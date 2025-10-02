class InstructionsScene extends Phaser.Scene {
    constructor() {
        super({ key: 'InstructionsScene' });
    }

    create() {
        // Background
        const background = this.add.image(400, 300, 'background').setScale(1.2);
        background.setTint(0x001133);
        
        // Add stars
        this.addStars();
        
        // Title
        this.add.text(400, 80, 'HOW TO PLAY', {
            fontFamily: 'Arial',
            fontSize: '36px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        // Instructions container
        const instructionsContainer = this.add.container(400, 300);
        
        // Instructions background
        const bg = this.add.rectangle(0, 0, 600, 350, 0x000000, 0.7)
            .setStrokeStyle(2, 0x4488ff);
        instructionsContainer.add(bg);
        
        // Instructions text
        const instructions = [
            { title: "OBJECTIVE", text: "Navigate through the maze to reach the spaceship while avoiding space hazards." },
            { title: "CONTROLS", text: "Use ARROW KEYS or WASD to move your astronaut through the maze." },
            { title: "HAZARDS", text: "Different space hazards will chase you:\n• Solar Flares (orange) - Move directly toward you\n• Radiation Waves (green) - Move in wave patterns\n• Magnetic Storms (purple) - Move erratically" },
            { title: "EDUCATIONAL INFO", text: "Move close to hazards to learn interesting space facts about them!" },
            { title: "LIVES", text: "You have limited lives per level. Touching a hazard costs one life." },
            { title: "TIME LIMIT", text: "Complete each level before the timer runs out!" }
        ];
        
        let yOffset = -140;
        instructions.forEach(item => {
            // Title
            this.add.text(-280, yOffset, item.title + ":", {
                fontFamily: 'Arial',
                fontSize: '18px',
                color: '#4488ff',
                fontStyle: 'bold'
            }).setOrigin(0, 0);
            
            // Text
            this.add.text(-280, yOffset + 25, item.text, {
                fontFamily: 'Arial',
                fontSize: '16px',
                color: '#ffffff',
                wordWrap: { width: 550 }
            }).setOrigin(0, 0);
            
            yOffset += 60;
        });
        
        instructionsContainer.add(this.add.text(0, 150, "Good luck, astronaut!", {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#ffff00',
            fontStyle: 'italic'
        }).setOrigin(0.5));
        
        // Back button
        const backButton = this.add.rectangle(0, 200, 200, 50, 0x4488ff, 0.8)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => this.scene.start('MenuScene'));
        
        const backText = this.add.text(0, 200, 'BACK TO MENU', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0.5);
        
        instructionsContainer.add(backButton);
        instructionsContainer.add(backText);
    }
    
    addStars() {
        // Add twinkling stars to the background
        for (let i = 0; i < 100; i++) {
            const x = Phaser.Math.Between(0, 800);
            const y = Phaser.Math.Between(0, 600);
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
}