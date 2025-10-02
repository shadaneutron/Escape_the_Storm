class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        this.player = null;
        this.walls = null;
        this.hazards = [];
        this.spaceship = null;
        this.currentLevel = 1;
        this.lives = GAME_CONSTANTS.LIVES_PER_LEVEL;
        this.timeRemaining = 0;
        this.timerText = null;
        this.livesText = null;
        this.levelText = null;
        this.narrationPlayed = false;
    }

    init(data) {
        this.currentLevel = data.level || 1;
        this.lives = GAME_CONSTANTS.LIVES_PER_LEVEL;
        this.hazards = [];
    }

    create() {
        // Get level data
        const levelData = LEVEL_DATA[this.currentLevel - 1];
        this.timeRemaining = levelData.timeLimit;
        
        // Add background with ambient color based on level
        const background = this.add.image(400, 300, levelData.background || 'background').setScale(1.2);
        background.setTint(levelData.ambientColor || 0xffffff);
        
        // Add environmental effects based on level data
        this.addEnvironmentalEffects(levelData);
        
        // Create maze from level data
        this.createMaze(levelData);
        
        // Create player
        this.createPlayer();
        
        // Create hazards
        this.createHazards(levelData);
        
        // Create spaceship (goal)
        this.createSpaceship();
        
        // Setup UI
        this.setupUI();
        
        // Setup controls
        this.setupControls();
        
        // Start timer
        this.startTimer();
        
        // Play narration
        this.playNarration(levelData);
        
        // Display difficulty indicator
        this.displayDifficultyIndicator(levelData);
        
        // Create power-up
        this.time.delayedCall(5000, () => {
            this.createPowerUp();
        });
        
        // Create particle texture for effects
        this.createParticleTexture();
        
        // Initialize educational tooltip system
        this.initTooltipSystem();
    }
    
    addEnvironmentalEffects(levelData) {
        // Add environmental effects based on level data
        if (!levelData.environmentEffects) return;
        
        if (levelData.environmentEffects.includes('stars')) {
            this.addStars();
        }
        
        if (levelData.environmentEffects.includes('dust')) {
            this.addSpaceDust();
        }
        
        if (levelData.environmentEffects.includes('nebula')) {
            this.addNebula(levelData.ambientColor);
        }
        
        if (levelData.environmentEffects.includes('asteroids')) {
            this.addAsteroids();
        }
    }
    
    addStars() {
        // Add twinkling stars to the background
        for (let i = 0; i < 50; i++) {
            const x = Phaser.Math.Between(0, this.cameras.main.width);
            const y = Phaser.Math.Between(0, this.cameras.main.height);
            const size = Phaser.Math.FloatBetween(0.5, 2);
            
            const star = this.add.circle(x, y, 2, 0xffffff, 1).setScale(size);
            
            // Make stars twinkle
            this.tweens.add({
                targets: star,
                alpha: 0.3,
                scale: size * 0.8,
                duration: Phaser.Math.Between(1000, 3000),
                yoyo: true,
                repeat: -1
            });
        }
    }
    
    addSpaceDust() {
        // Add floating space dust particles
        const particles = this.add.particles('particle');
        
        particles.createEmitter({
            x: { min: 0, max: this.cameras.main.width },
            y: { min: 0, max: this.cameras.main.height },
            lifespan: 15000,
            speedX: { min: -5, max: 5 },
            speedY: { min: -5, max: 5 },
            scale: { start: 0.1, end: 0.05 },
            quantity: 1,
            frequency: 500,
            alpha: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            tint: 0xaaaaff
        });
    }
    
    addNebula(color) {
        // Add nebula effect in the background
        for (let i = 0; i < 3; i++) {
            const x = Phaser.Math.Between(100, this.cameras.main.width - 100);
            const y = Phaser.Math.Between(100, this.cameras.main.height - 100);
            
            const nebula = this.add.circle(x, y, 100, color || 0x9966ff, 0.1);
            
            // Make nebula pulse
            this.tweens.add({
                targets: nebula,
                alpha: 0.05,
                scale: 1.2,
                duration: 5000,
                yoyo: true,
                repeat: -1
            });
        }
    }
    
    addAsteroids() {
        // Add floating asteroids in the background
        for (let i = 0; i < 5; i++) {
            const x = Phaser.Math.Between(0, this.cameras.main.width);
            const y = Phaser.Math.Between(0, this.cameras.main.height);
            
            const asteroid = this.add.circle(x, y, Phaser.Math.Between(5, 15), 0x888888, 1);
            
            // Make asteroids float around
            this.tweens.add({
                targets: asteroid,
                x: x + Phaser.Math.Between(-100, 100),
                y: y + Phaser.Math.Between(-100, 100),
                duration: Phaser.Math.Between(10000, 20000),
                yoyo: true,
                repeat: -1
            });
        }
    }
    
    displayDifficultyIndicator(levelData) {
        // Display difficulty indicator
        const difficulty = levelData.difficulty || 'normal';
        let color;
        
        switch(difficulty) {
            case 'easy':
                color = 0x00ff00;
                break;
            case 'medium':
                color = 0xffff00;
                break;
            case 'hard':
                color = 0xff0000;
                break;
            default:
                color = 0xffffff;
        }
        
        const difficultyText = this.add.text(
            this.cameras.main.width - 20, 
            60, 
            `Difficulty: ${difficulty.toUpperCase()}`, 
            { 
                fontSize: '16px', 
                fill: '#ffffff',
                stroke: '#000000',
                strokeThickness: 2
            }
        ).setOrigin(1, 0);
        
        // Add color indicator
        this.add.circle(difficultyText.x - difficultyText.width - 10, difficultyText.y + 8, 6, color);
    }

    update(time, delta) {
        // Delta-based movement for consistent speed regardless of framerate
        const deltaFactor = delta / 16.67; // 16.67ms is roughly 60fps
        
        // Update player movement with delta time
        this.updatePlayerMovement(deltaFactor);
        
        // Update hazards with delta time
        this.updateHazards(deltaFactor);
        
        // Check for collisions
        this.checkCollisions();
        
        // Check for educational tooltips
    this.checkForEducationalTooltips();
        
        // Optimize by only updating visible objects
        this.optimizeRendering();
        
        // Add interactive power-up collection
        if (this.powerUp && Phaser.Geom.Intersects.RectangleToRectangle(
            this.player.getBounds(),
            this.powerUp.getBounds()
        )) {
            this.collectPowerUp();
        }
        
        // Update environmental effects
        this.updateEnvironmentalEffects(delta);
    }
    
    updateEnvironmentalEffects(delta) {
        // Update stars twinkling
        if (this.stars) {
            this.stars.getChildren().forEach(star => {
                if (!star.tween || !star.tween.isPlaying()) {
                    star.tween = this.tweens.add({
                        targets: star,
                        alpha: Phaser.Math.FloatBetween(0.3, 1),
                        scale: Phaser.Math.FloatBetween(0.5, 1.5) * star.baseScale,
                        duration: Phaser.Math.Between(1000, 3000),
                        yoyo: true,
                        repeat: 0
                    });
                }
            });
        }
        
        // Update space dust movement
        if (this.spaceDust) {
            this.spaceDust.getChildren().forEach(dust => {
                dust.x -= dust.speedX * delta / 16;
                dust.y += dust.speedY * delta / 16;
                
                // Wrap around screen
                if (dust.x < -10) dust.x = 810;
                if (dust.x > 810) dust.x = -10;
                if (dust.y < -10) dust.y = 610;
                if (dust.y > 610) dust.y = -10;
            });
        }
    }
    
    createPowerUp() {
        // Create a random power-up in an open space
        const validPositions = [];
        
        // Find valid positions (not in walls)
        for (let y = 1; y < this.maze.height - 1; y++) {
            for (let x = 1; x < this.maze.width - 1; x++) {
                if (!this.maze.getCell(x, y)) {
                    validPositions.push({ x, y });
                }
            }
        }
        
        if (validPositions.length > 0) {
            // Choose random position
            const pos = Phaser.Utils.Array.GetRandom(validPositions);
            const pixelX = pos.x * this.maze.cellSize + this.maze.cellSize / 2;
            const pixelY = pos.y * this.maze.cellSize + this.maze.cellSize / 2;
            
            // Create power-up
            const powerUpTypes = ['shield', 'speed', 'time'];
            const type = Phaser.Utils.Array.GetRandom(powerUpTypes);
            
            this.powerUp = this.add.container(pixelX, pixelY);
            
            // Visual representation
            const circle = this.add.circle(0, 0, 10, 0x00ffff, 1);
            const icon = this.add.text(0, 0, type === 'shield' ? '🛡️' : type === 'speed' ? '⚡' : '⏱️', {
                fontSize: '16px'
            }).setOrigin(0.5);
            
            this.powerUp.add([circle, icon]);
            this.powerUp.type = type;
            
            // Add pulsing effect
            this.tweens.add({
                targets: circle,
                scale: 1.3,
                alpha: 0.7,
                duration: 800,
                yoyo: true,
                repeat: -1
            });
            
            // Add getBounds method for collision detection
            this.powerUp.getBounds = () => {
                return new Phaser.Geom.Rectangle(
                    this.powerUp.x - 15,
                    this.powerUp.y - 15,
                    30,
                    30
                );
            };
        }
    }
    
    collectPowerUp() {
        if (!this.powerUp) return;
        
        // Apply power-up effect
        switch (this.powerUp.type) {
            case 'shield':
                // Add shield effect
                this.player.hasShield = true;
                const shield = this.add.circle(0, 0, 20, 0x00ffff, 0.4);
                this.player.add(shield);
                
                // Show message
                this.showMessage('Shield activated! Protects from one hazard.');
                
                // Shield expires after 10 seconds
                this.time.delayedCall(10000, () => {
                    if (this.player && this.player.hasShield) {
                        this.player.hasShield = false;
                        shield.destroy();
                        this.showMessage('Shield deactivated!');
                    }
                });
                break;
                
            case 'speed':
                // Increase player speed
                this.player.speedBoost = 1.5;
                
                // Show message
                this.showMessage('Speed boost activated!');
                
                // Speed boost expires after 8 seconds
                this.time.delayedCall(8000, () => {
                    if (this.player) {
                        this.player.speedBoost = 1;
                        this.showMessage('Speed boost deactivated!');
                    }
                });
                break;
                
            case 'time':
                // Add extra time
                this.timeRemaining += 10;
                this.updateTimerText();
                
                // Show message
                this.showMessage('+10 seconds added to timer!');
                break;
        }
        
        // Play sound effect
        // this.sound.play('powerup');
        
        // Show particle effect
        this.addCollectParticles(this.powerUp.x, this.powerUp.y);
        
        // Remove power-up
        this.powerUp.destroy();
        this.powerUp = null;
        
        // Create a new power-up after some time
        this.time.delayedCall(Phaser.Math.Between(5000, 15000), () => {
            this.createPowerUp();
        });
    }
    
    addCollectParticles(x, y) {
        const particles = this.add.particles(x, y, 'particle', {
            speed: { min: 50, max: 150 },
            scale: { start: 0.8, end: 0 },
            lifespan: 800,
            blendMode: 'ADD',
            quantity: 20
        });
        
        // Auto-destroy after animation completes
        this.time.delayedCall(1000, () => {
            particles.destroy();
        });
    }
    
    showMessage(text) {
        // Create or update floating message
        if (this.messageText) {
            this.messageText.destroy();
        }
        
        this.messageText = this.add.text(400, 100, text, {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5).setDepth(1000);
        
        // Animate message
        this.tweens.add({
            targets: this.messageText,
            y: 80,
            alpha: { from: 0, to: 1 },
            duration: 500,
            ease: 'Power2',
            yoyo: true,
            hold: 1500,
            onComplete: () => {
                if (this.messageText) {
                    this.messageText.destroy();
                    this.messageText = null;
                }
            }
        });
    }
    
    checkForEducationalTooltips() {
        // Check if player is near any hazard to show educational tooltip
        if (!this.hazards || !this.hazards.length) return;
        
        let closestHazard = null;
        let closestDistance = 150; // Detection radius
        
        this.hazards.forEach(hazard => {
            if (!hazard.active) return;
            
            const distance = Phaser.Math.Distance.Between(
                this.player.x, this.player.y,
                hazard.x, hazard.y
            );
            
            if (distance < closestDistance) {
                closestDistance = distance;
                closestHazard = hazard;
            }
        });
        
        // Show or hide tooltip based on proximity
        if (closestHazard) {
            this.showHazardTooltip(closestHazard);
        } else {
            this.hideHazardTooltip();
        }
    }
    
    showHazardTooltip(hazard) {
        // Get educational info based on hazard type
        const info = this.getHazardEducationalInfo(hazard.hazardType);
        
        // Create or update tooltip
        if (!this.educationalTooltip) {
            // Create tooltip container
            this.educationalTooltip = this.add.container(0, 0);
            
            // Add background
            const bg = this.add.rectangle(0, 0, 300, 120, 0x000000, 0.8)
                .setStrokeStyle(2, 0xffffff);
            this.educationalTooltip.add(bg);
            
            // Add title
            this.tooltipTitle = this.add.text(0, -45, '', {
                fontFamily: 'Arial',
                fontSize: '18px',
                color: '#ffffff',
                fontStyle: 'bold'
            }).setOrigin(0.5, 0.5);
            this.educationalTooltip.add(this.tooltipTitle);
            
            // Add description
            this.tooltipDesc = this.add.text(0, -10, '', {
                fontFamily: 'Arial',
                fontSize: '14px',
                color: '#ffffff',
                wordWrap: { width: 280 }
            }).setOrigin(0.5, 0.5);
            this.educationalTooltip.add(this.tooltipDesc);
            
            // Add fact
            this.tooltipFact = this.add.text(0, 30, '', {
                fontFamily: 'Arial',
                fontSize: '12px',
                color: '#ffff00',
                fontStyle: 'italic',
                wordWrap: { width: 280 }
            }).setOrigin(0.5, 0.5);
            this.educationalTooltip.add(this.tooltipFact);
        }
        
        // Update tooltip content
        this.tooltipTitle.setText(info.title);
        this.tooltipDesc.setText(info.description);
        this.tooltipFact.setText("Fun Fact: " + info.fact);
        
        // Position tooltip above hazard
        this.educationalTooltip.setPosition(hazard.x, hazard.y - 100);
        
        // Make tooltip visible
        this.educationalTooltip.setVisible(true);
    }
    
    hideHazardTooltip() {
        if (this.educationalTooltip) {
            this.educationalTooltip.setVisible(false);
        }
    }
    
    getHazardEducationalInfo(hazardType) {
        // Return educational information based on hazard type
        switch(hazardType) {
            case 'solar_flare':
                return {
                    title: "Solar Flare",
                    description: "A sudden flash of increased brightness on the Sun, often accompanied by a coronal mass ejection.",
                    fact: "The largest solar flare ever recorded was in 2003 and was so powerful it damaged satellites and caused power outages."
                };
            case 'radiation_wave':
                return {
                    title: "Radiation Wave",
                    description: "Harmful energy particles that can damage spacecraft and astronauts without proper shielding.",
                    fact: "Space radiation comes from solar flares, cosmic rays, and trapped radiation belts around planets."
                };
            case 'magnetic_storm':
                return {
                    title: "Magnetic Storm",
                    description: "Disturbances in Earth's magnetosphere caused by solar wind shock waves.",
                    fact: "Magnetic storms can create beautiful auroras (Northern/Southern Lights) visible near Earth's poles."
                };
            default:
                return {
                    title: "Space Hazard",
                    description: "A dangerous phenomenon in outer space that poses risks to spacecraft and astronauts.",
                    fact: "Space is filled with various hazards including micrometeoroids that travel at speeds up to 20,000 mph."
                };
        }
    }
    
    optimizeRendering() {
        // Only process objects within camera view
        const cam = this.cameras.main;
        const bounds = new Phaser.Geom.Rectangle(
            cam.scrollX, 
            cam.scrollY, 
            cam.width, 
            cam.height
        );
        
        // Optimize hazards - only update those in view
        this.hazards.forEach(hazard => {
            if (Phaser.Geom.Rectangle.Contains(bounds, hazard.x, hazard.y)) {
                hazard.setActive(true).setVisible(true);
            } else {
                // Keep physics active but skip rendering for off-screen objects
                if (Phaser.Math.Distance.Between(this.player.x, this.player.y, hazard.x, hazard.y) > 400) {
                    hazard.setActive(false).setVisible(false);
                }
            }
        });
    }

    createMaze(levelData) {
        // Load maze layout from level data
        const mazeData = this.cache.json.get(levelData.layout);
        
        // Create wall group
        this.walls = this.physics.add.staticGroup();
        
        // Create walls based on maze data
        for (let y = 0; y < mazeData.height; y++) {
            for (let x = 0; x < mazeData.width; x++) {
                if (mazeData.grid[y][x] === 1) {
                    // Wall tile
                    const wall = this.walls.create(x * 32 + 16, y * 32 + 16, 'wall');
                    wall.setScale(0.5).refreshBody();
                    wall.setTint(0x00ffff); // Neon blue color for walls
                }
            }
        }
    }

    createPlayer() {
        // Create player at starting position
        this.player = new Player(this, 48, 48, 'player');
        this.add.existing(this.player);
        this.physics.add.existing(this.player);
        
        // Set player collision with walls
        this.physics.add.collider(this.player, this.walls);
    }

    createHazards(levelData) {
        // Create hazards based on level data
        levelData.hazards.forEach((hazardType, index) => {
            // Create hazard at a position away from player
            const hazard = new Hazard(
                this, 
                200 + index * 100, 
                200 + index * 50, 
                hazardType,
                this.currentLevel
            );
            this.add.existing(hazard);
            this.physics.add.existing(hazard);
            
            // Set hazard collision with walls
            this.physics.add.collider(hazard, this.walls);
            
            // Add to hazards array
            this.hazards.push(hazard);
        });
    }

    createSpaceship() {
        // Create spaceship at end of maze
        this.spaceship = this.physics.add.sprite(750, 550, 'spaceship');
        this.spaceship.setScale(0.5);
        
        // Add overlap detection with player
        this.physics.add.overlap(
            this.player, 
            this.spaceship, 
            this.reachSpaceship, 
            null, 
            this
        );
    }

    setupUI() {
        // Create UI elements
        this.livesText = this.add.text(20, 20, `Lives: ${this.lives}`, {
            font: '18px Arial',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3
        });
        
        this.timerText = this.add.text(20, 50, `Time: ${this.timeRemaining}`, {
            font: '18px Arial',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3
        });
        
        this.levelText = this.add.text(20, 80, `Level: ${this.currentLevel}`, {
            font: '18px Arial',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3
        });
    }

    setupControls() {
        // Set up keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        
        // WASD keys
        this.wasd = {
            up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
            down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
            left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
            right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D)
        };
        
        // Touch controls for mobile
        this.input.on('pointerdown', (pointer) => {
            this.handleTouchInput(pointer);
        });
        
        this.input.on('pointermove', (pointer) => {
            if (pointer.isDown) {
                this.handleTouchInput(pointer);
            }
        });
    }

    handleTouchInput(pointer) {
        // Only handle touch input if game is on mobile
        if (!this.sys.game.device.os.desktop) {
            const touchX = pointer.x;
            const touchY = pointer.y;
            
            // Calculate direction from player to touch point
            const angle = Phaser.Math.Angle.Between(
                this.player.x, 
                this.player.y, 
                touchX, 
                touchY
            );
            
            // Convert angle to direction
            const dx = Math.cos(angle);
            const dy = Math.sin(angle);
            
            // Set player velocity based on touch direction
            this.player.setVelocity(
                dx * GAME_CONSTANTS.PLAYER_SPEED,
                dy * GAME_CONSTANTS.PLAYER_SPEED
            );
        }
    }

    startTimer() {
        // Create timer event
        this.timerEvent = this.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });
    }

    updateTimer() {
        this.timeRemaining--;
        this.timerText.setText(`Time: ${this.timeRemaining}`);
        
        if (this.timeRemaining <= 0) {
            // Time's up - player loses
            this.playerLose();
        }
    }

    playNarration(levelData) {
        // Play narration audio for this level
        if (!this.narrationPlayed) {
            const narration = this.sound.add(`narration_${this.currentLevel}`);
            narration.play();
            this.narrationPlayed = true;
        }
    }

    updatePlayerMovement(deltaFactor = 1) {
        // Reset velocity
        this.player.setVelocity(0);
        
        // Apply smooth acceleration and deceleration
        const speed = GAME_CONSTANTS.PLAYER_SPEED * deltaFactor;
        const acceleration = speed * 2; // Faster acceleration for responsive controls
        
        // Horizontal movement with improved responsiveness
        if (this.cursors.left.isDown || this.wasd.left.isDown) {
            this.player.setVelocityX(-speed);
            // Apply quick direction change if moving in opposite direction
            if (this.player.body.velocity.x > 0) {
                this.player.setVelocityX(-acceleration);
            }
        } else if (this.cursors.right.isDown || this.wasd.right.isDown) {
            this.player.setVelocityX(speed);
            // Apply quick direction change if moving in opposite direction
            if (this.player.body.velocity.x < 0) {
                this.player.setVelocityX(acceleration);
            }
        }
        
        // Vertical movement with improved responsiveness
        if (this.cursors.up.isDown || this.wasd.up.isDown) {
            this.player.setVelocityY(-speed);
            // Apply quick direction change if moving in opposite direction
            if (this.player.body.velocity.y > 0) {
                this.player.setVelocityY(-acceleration);
            }
        } else if (this.cursors.down.isDown || this.wasd.down.isDown) {
            this.player.setVelocityY(speed);
            // Apply quick direction change if moving in opposite direction
            if (this.player.body.velocity.y < 0) {
                this.player.setVelocityY(acceleration);
            }
        }
        
        // Normalize diagonal movement to prevent faster diagonal speed
        if (this.player.body.velocity.x !== 0 && this.player.body.velocity.y !== 0) {
            this.player.body.velocity.normalize().scale(speed);
        }
        
        // Add visual feedback for movement
        if (this.player.body.velocity.x !== 0 || this.player.body.velocity.y !== 0) {
            // Add movement trail effect
            this.addMovementTrail();
        }
    }

    addMovementTrail() {
        // Add a trail effect behind the player for visual feedback
        const trail = this.add.image(this.player.x, this.player.y, 'player')
            .setAlpha(0.3)
            .setScale(0.4)
            .setTint(0x00ffff);
            
        // Fade out and remove the trail
        this.tweens.add({
            targets: trail,
            alpha: 0,
            scale: 0.2,
            duration: 300,
            onComplete: () => {
                trail.destroy();
            }
        });
    }
    
    updateHazards(deltaFactor = 1) {
        // Update each hazard with delta time for smooth movement
        this.hazards.forEach(hazard => {
            if (hazard.active) {
                hazard.update(deltaFactor);
                
                // Add visual effects to hazards based on type
                if (hazard.hazardType === 'solar_flare') {
                    this.addHazardParticles(hazard, 0xffaa00);
                } else if (hazard.hazardType === 'radiation_wave') {
                    this.addHazardParticles(hazard, 0x00ff00);
                } else if (hazard.hazardType === 'magnetic_storm') {
                    this.addHazardParticles(hazard, 0x9900ff);
                }
            }
        });
    }
    
    addHazardParticles(hazard, color) {
        // Only add particles occasionally to avoid performance issues
        if (Phaser.Math.Between(1, 10) > 8) {
            const particles = this.add.particles('particle');
            
            const emitter = particles.createEmitter({
                speed: 20,
                scale: { start: 0.2, end: 0 },
                blendMode: 'ADD',
                lifespan: 300,
                tint: color
            });
            
            // Emit a few particles at hazard position
            emitter.explode(3, hazard.x, hazard.y);
            
            // Clean up particles after animation completes
            this.time.delayedCall(300, () => {
                particles.destroy();
            });
        }
    }

    checkCollisions() {
        // Check for collisions between player and hazards
        this.hazards.forEach(hazard => {
            this.physics.overlap(
                this.player,
                hazard,
                this.hitHazard,
                null,
                this
            );
        });
    }

    hitHazard(player, hazard) {
        // Player hit by hazard
        this.lives--;
        this.livesText.setText(`Lives: ${this.lives}`);
        
        // Play hit sound
        this.sound.play('hazard_hit');
        
        // Flash player to indicate damage
        this.tweens.add({
            targets: player,
            alpha: 0.5,
            duration: 100,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
                player.alpha = 1;
            }
        });
        
        // Reset player position
        player.x = 48;
        player.y = 48;
        
        // Check if player lost all lives
        if (this.lives <= 0) {
            this.playerLose();
        }
    }

    reachSpaceship() {
        // Player reached the spaceship - level complete
        
        // Stop timer
        this.timerEvent.remove();
        
        // Play success sound
        this.sound.play('level_complete');
        
        // Go to level complete scene
        this.scene.start('LevelCompleteScene', {
            level: this.currentLevel,
            nextLevel: Math.min(this.currentLevel + 1, GAME_CONSTANTS.LEVELS)
        });
    }

    playerLose() {
        // Player lost (out of lives or time)
        
        // Stop timer
        if (this.timerEvent) {
            this.timerEvent.remove();
        }
        
        // Reset the current level
        this.scene.restart({ level: this.currentLevel });
    }
}