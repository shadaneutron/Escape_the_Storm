class LevelCompleteScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LevelCompleteScene' });
    }

    init(data) {
        this.currentLevel = data.level;
        this.nextLevel = data.nextLevel;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Add background
        this.add.image(width / 2, height / 2, 'background').setScale(1.2);

        // Add level complete text
        this.add.text(width / 2, height / 4, 'LEVEL COMPLETE!', {
            font: 'bold 42px Arial',
            fill: '#ffffff',
            stroke: '#000000',
            strokeThickness: 6
        }).setOrigin(0.5);

        // Add educational fact from level data
        const levelData = LEVEL_DATA[this.currentLevel - 1];
        
        // Create comic-style panel for the fact
        this.createFactPanel(width / 2, height / 2, levelData.narration);

        // Create continue button
        const continueButton = this.add.image(width / 2, height * 0.75, 'button')
            .setDisplaySize(220, 60)
            .setInteractive({ useHandCursor: true });

        // Add text to button
        const buttonText = this.currentLevel < GAME_CONSTANTS.LEVELS ? 
            'NEXT LEVEL' : 'BACK TO MENU';
            
        this.add.text(width / 2, height * 0.75, buttonText, {
            font: 'bold 20px Arial',
            fill: '#000000'
        }).setOrigin(0.5);

        // Button hover effect
        continueButton.on('pointerover', () => {
            continueButton.setTint(0xcccccc);
        });

        continueButton.on('pointerout', () => {
            continueButton.clearTint();
        });

        // Button click - go to next level or back to menu
        continueButton.on('pointerdown', () => {
            if (this.currentLevel < GAME_CONSTANTS.LEVELS) {
                this.scene.start('GameScene', { level: this.nextLevel });
            } else {
                // Game completed - back to menu
                this.scene.start('MenuScene');
            }
        });
    }

    createFactPanel(x, y, fact) {
        // Create comic-style panel background
        const panel = this.add.graphics();
        panel.fillStyle(0x333366, 0.8);
        panel.fillRoundedRect(x - 300, y - 100, 600, 200, 20);
        panel.lineStyle(4, 0xffff00);
        panel.strokeRoundedRect(x - 300, y - 100, 600, 200, 20);

        // Add fact title
        this.add.text(x, y - 70, 'SPACE WEATHER FACT:', {
            font: 'bold 24px Arial',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Add fact text
        this.add.text(x, y, fact, {
            font: '20px Arial',
            fill: '#ffffff',
            align: 'center',
            wordWrap: { width: 550 }
        }).setOrigin(0.5);

        // Add small astronaut image
        const astronaut = this.add.image(x - 250, y - 80, 'player').setScale(0.3);
        
        // Add small animation to the astronaut
        this.tweens.add({
            targets: astronaut,
            y: astronaut.y - 10,
            duration: 1000,
            yoyo: true,
            repeat: -1
        });
    }
}