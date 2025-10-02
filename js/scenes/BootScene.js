class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Display loading screen
        this.createLoadingScreen();

        // Load assets
        this.loadAssets();

        // Update loading bar as assets load
        this.load.on('progress', (value) => {
            this.updateLoadingBar(value);
        });

        this.load.on('complete', () => {
            // Wait a moment before transitioning to menu
            this.time.delayedCall(500, () => {
                this.scene.start('MenuScene');
            });
        });
    }

    createLoadingScreen() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Loading text
        this.add.text(width / 2, height / 2 - 50, 'Loading Escape the Storm...', {
            font: '24px Arial',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Loading bar background
        this.add.rectangle(width / 2, height / 2, 400, 30, 0x333333);
        
        // Loading bar
        this.loadingBar = this.add.rectangle(width / 2 - 200, height / 2, 0, 30, 0x00ff00);
        this.loadingBar.setOrigin(0, 0.5);
    }

    updateLoadingBar(value) {
        // Update loading bar width based on progress (0-1)
        this.loadingBar.width = 400 * value;
    }

    loadAssets() {
        // Load images
        this.load.image('player', 'assets/images/astronaut.png');
        this.load.image('spaceship', 'assets/images/spaceship.png');
        this.load.image('wall', 'assets/images/wall.png');
        this.load.image('background', 'assets/images/space_background.png');
        
        // Load hazard sprites
        this.load.image('solar_flare', 'assets/images/solar_flare.png');
        this.load.image('radiation_wave', 'assets/images/radiation_wave.png');
        this.load.image('magnetic_storm', 'assets/images/magnetic_storm.png');
        
        // Load UI elements
        this.load.image('life_icon', 'assets/images/life_icon.png');
        this.load.image('button', 'assets/images/button.png');
        
        // Load audio
        this.load.audio('background_music', 'assets/audio/background_music.mp3');
        this.load.audio('level_complete', 'assets/audio/level_complete.mp3');
        this.load.audio('hazard_hit', 'assets/audio/hazard_hit.mp3');
        
        // Load narrations for each level
        for (let i = 1; i <= GAME_CONSTANTS.LEVELS; i++) {
            this.load.audio(`narration_${i}`, `assets/audio/narration_${i}.mp3`);
        }
        
        // Load level data
        for (let i = 1; i <= GAME_CONSTANTS.LEVELS; i++) {
            this.load.json(`level${i}`, `assets/levels/level${i}.json`);
        }
    }
}