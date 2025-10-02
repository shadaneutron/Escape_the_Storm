class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        // Background
        const background = this.add.image(400, 300, 'background').setScale(1.2);
        
        // Add stars
        this.addStars();
        
        // Title
        this.add.text(400, 150, 'ESCAPE THE STORM', {
            fontFamily: 'Arial',
            fontSize: '48px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5).setShadow(0, 0, '#00ccff', 10);
        
        // Subtitle
        this.add.text(400, 210, 'A Space Weather Adventure', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#4488ff'
        }).setOrigin(0.5);
        
        // Create buttons
        this.createButton(400, 300, 'PLAY GAME', () => {
            this.scene.start('GameScene', { level: 1 });
        });
        
        this.createButton(400, 370, 'INSTRUCTIONS', () => {
            this.scene.start('InstructionsScene');
        });
        
        this.createButton(400, 440, 'SETTINGS', () => {
            this.toggleSettings();
        });
        
        // Create settings panel (hidden by default)
        this.createSettingsPanel();
    }
    
    createButton(x, y, text, callback) {
        const button = this.add.rectangle(x, y, 250, 50, 0x4488ff, 0.8)
            .setInteractive({ useHandCursor: true })
            .on('pointerover', () => {
                button.setFillStyle(0x66aaff, 0.9);
                buttonText.setScale(1.1);
            })
            .on('pointerout', () => {
                button.setFillStyle(0x4488ff, 0.8);
                buttonText.setScale(1);
            })
            .on('pointerdown', callback);
        
        const buttonText = this.add.text(x, y, text, {
            fontFamily: 'Arial',
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);
        
        return { button, buttonText };
    }
    
    createSettingsPanel() {
        // Settings panel container
        this.settingsPanel = this.add.container(400, 300);
        this.settingsPanel.setVisible(false);
        
        // Panel background
        const bg = this.add.rectangle(0, 0, 400, 300, 0x000000, 0.9)
            .setStrokeStyle(2, 0x4488ff);
        this.settingsPanel.add(bg);
        
        // Title
        const title = this.add.text(0, -120, 'SETTINGS', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.settingsPanel.add(title);
        
        // Sound toggle
        const soundText = this.add.text(-150, -60, 'Sound Effects:', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0, 0.5);
        this.settingsPanel.add(soundText);
        
        const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
        const soundToggle = this.createToggle(100, -60, soundEnabled, (enabled) => {
            localStorage.setItem('soundEnabled', enabled);
        });
        this.settingsPanel.add(soundToggle);
        
        // Narration toggle
        const narrationText = this.add.text(-150, 0, 'Narration:', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0, 0.5);
        this.settingsPanel.add(narrationText);
        
        const narrationEnabled = localStorage.getItem('narrationEnabled') !== 'false';
        const narrationToggle = this.createToggle(100, 0, narrationEnabled, (enabled) => {
            localStorage.setItem('narrationEnabled', enabled);
        });
        this.settingsPanel.add(narrationToggle);
        
        // Difficulty selection
        const difficultyText = this.add.text(-150, 60, 'Difficulty:', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0, 0.5);
        this.settingsPanel.add(difficultyText);
        
        // Difficulty options
        const difficulties = ['Easy', 'Normal', 'Hard'];
        let currentDifficulty = localStorage.getItem('difficulty') || 'Normal';
        
        difficulties.forEach((diff, index) => {
            const x = 20 + index * 80;
            const isSelected = diff === currentDifficulty;
            
            const diffButton = this.add.rectangle(x, 60, 70, 30, isSelected ? 0x66aaff : 0x444444, 0.8)
                .setStrokeStyle(2, isSelected ? 0xffffff : 0x666666)
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => {
                    // Update selection
                    difficulties.forEach((d, i) => {
                        const btn = this.settingsPanel.list[7 + i * 2]; // Get button from container
                        const txt = this.settingsPanel.list[8 + i * 2]; // Get text from container
                        
                        if (d === diff) {
                            btn.setFillStyle(0x66aaff, 0.8);
                            btn.setStrokeStyle(2, 0xffffff);
                            txt.setColor('#ffffff');
                        } else {
                            btn.setFillStyle(0x444444, 0.8);
                            btn.setStrokeStyle(2, 0x666666);
                            txt.setColor('#aaaaaa');
                        }
                    });
                    
                    // Save setting
                    localStorage.setItem('difficulty', diff);
                    currentDifficulty = diff;
                });
            
            const diffText = this.add.text(x, 60, diff, {
                fontFamily: 'Arial',
                fontSize: '14px',
                color: isSelected ? '#ffffff' : '#aaaaaa'
            }).setOrigin(0.5);
            
            this.settingsPanel.add(diffButton);
            this.settingsPanel.add(diffText);
        });
        
        // Close button
        const closeButton = this.add.rectangle(0, 120, 150, 40, 0x4488ff, 0.8)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => {
                this.toggleSettings();
            });
        
        const closeText = this.add.text(0, 120, 'CLOSE', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0.5);
        
        this.settingsPanel.add(closeButton);
        this.settingsPanel.add(closeText);
    }
    
    createToggle(x, y, initialState, callback) {
        const toggleContainer = this.add.container(x, y);
        
        const bg = this.add.rectangle(0, 0, 60, 30, 0x444444, 1)
            .setStrokeStyle(2, 0x666666)
            .setInteractive({ useHandCursor: true });
        
        const knob = this.add.circle(initialState ? 15 : -15, 0, 12, initialState ? 0x66aaff : 0x888888);
        
        toggleContainer.add(bg);
        toggleContainer.add(knob);
        
        let isOn = initialState;
        
        bg.on('pointerdown', () => {
            isOn = !isOn;
            
            // Animate the knob
            this.tweens.add({
                targets: knob,
                x: isOn ? 15 : -15,
                duration: 200,
                ease: 'Power2'
            });
            
            // Change colors
            knob.setFillStyle(isOn ? 0x66aaff : 0x888888);
            
            // Call the callback
            if (callback) callback(isOn);
        });
        
        return toggleContainer;
    }
    
    toggleSettings() {
        this.settingsPanel.setVisible(!this.settingsPanel.visible);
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