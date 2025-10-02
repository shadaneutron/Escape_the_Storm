// Initialize the Phaser game
document.addEventListener('DOMContentLoaded', function() {
    // Create the game instance
    const game = new Phaser.Game(config);
    
    // Add global game variables
    game.globals = {
        // Track player progress
        currentLevel: 1,
        maxLevelUnlocked: 1,
        
        // Audio settings
        narrationEnabled: true,
        soundEnabled: true,
        
        // Save/load game progress
        saveProgress: function() {
            localStorage.setItem('escapeTheStorm_progress', JSON.stringify({
                maxLevelUnlocked: this.maxLevelUnlocked
            }));
        },
        
        loadProgress: function() {
            const savedData = localStorage.getItem('escapeTheStorm_progress');
            if (savedData) {
                const data = JSON.parse(savedData);
                this.maxLevelUnlocked = data.maxLevelUnlocked || 1;
            }
        }
    };
    
    // Load saved progress
    game.globals.loadProgress();
});