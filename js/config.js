// Game configuration
const GAME_CONFIG = {
    type: Phaser.WEBGL,
    parent: 'game-container',
    width: 800,
    height: 600,
    backgroundColor: '#000033',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false,
            fps: 60,
            timeScale: 1
        }
    },
    scene: [
        BootScene,
        MenuScene,
        InstructionsScene,
        GameScene,
        LevelCompleteScene
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    pixelArt: true,
    antialias: false,
    roundPixels: true,
    fps: {
        target: 60,
        min: 30,
        forceSetTimeOut: true
    }
};

// Game Constants
const GAME_CONSTANTS = {
    LEVELS: 10,
    LIVES_PER_LEVEL: 3,
    HAZARD_TYPES: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
    PLAYER_SPEED: 150,
    INITIAL_HAZARD_SPEED: 100
};

// Level Data Structure
const LEVEL_DATA = [
    {
        id: 1,
        layout: 'level1',
        hazards: ['solar_flare'],
        narration: "Solar flares can cause beautiful auroras on Earth.",
        timeLimit: 60,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xff9900,
        difficulty: 'easy',
        environmentEffects: ['stars', 'dust']
    },
    {
        id: 2,
        layout: 'level2',
        hazards: ['solar_flare', 'radiation_wave'],
        narration: "Solar flares can disrupt radio signals on Earth.",
        timeLimit: 55,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xffaa00,
        difficulty: 'medium',
        environmentEffects: ['stars', 'dust', 'nebula']
    },
    {
        id: 3,
        layout: 'level3',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Magnetic storms can damage satellites and power grids.",
        timeLimit: 50,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xaa00ff,
        difficulty: 'hard',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    },
    {
        id: 4,
        layout: 'level4',
        hazards: ['solar_flare', 'radiation_wave'],
        narration: "Solar radiation can be harmful to astronauts in space.",
        timeLimit: 70,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xffbb00,
        difficulty: 'medium',
        environmentEffects: ['stars', 'dust', 'nebula']
    },
    {
        id: 5,
        layout: 'level5',
        hazards: ['solar_flare', 'radiation_wave'],
        narration: "The Sun's magnetic field changes every 11 years.",
        timeLimit: 70,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xffcc00,
        difficulty: 'medium',
        environmentEffects: ['stars', 'dust', 'nebula']
    },
    {
        id: 6,
        layout: 'level6',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Solar storms can affect GPS signals on Earth.",
        timeLimit: 80,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xdd00ff,
        difficulty: 'hard',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    },
    {
        id: 7,
        layout: 'level7',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Earth's magnetic field protects us from solar radiation.",
        timeLimit: 80,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xcc00ff,
        difficulty: 'hard',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    },
    {
        id: 8,
        layout: 'level8',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Solar wind is a stream of charged particles from the Sun.",
        timeLimit: 90,
        lives: 3,
        background: 'space_background',
        ambientColor: 0xbb00ff,
        difficulty: 'hard',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    },
    {
        id: 9,
        layout: 'level9',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Coronal Mass Ejections can cause geomagnetic storms.",
        timeLimit: 90,
        lives: 3,
        background: 'space_background',
        ambientColor: 0x9900ff,
        difficulty: 'expert',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    },
    {
        id: 10,
        layout: 'level10',
        hazards: ['solar_flare', 'radiation_wave', 'magnetic_storm'],
        narration: "Space weather can affect satellites and power grids.",
        timeLimit: 100,
        lives: 3,
        background: 'space_background',
        ambientColor: 0x8800ff,
        difficulty: 'expert',
        environmentEffects: ['stars', 'dust', 'nebula', 'asteroids']
    }
];
