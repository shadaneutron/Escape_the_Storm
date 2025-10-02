class Hazard extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, texture, hazardType) {
        super(scene, x, y, texture);

        // Set hazard properties
        this.hazardType = hazardType;
        this.speed = GAME_CONSTANTS.INITIAL_HAZARD_SPEED;

        // Scale based on hazard type
        switch (hazardType) {
            case 'solar_flare':
                this.setScale(0.6);
                this.speed *= 1.0;
                break;
            case 'radiation_wave':
                this.setScale(0.7); // larger but slower
                this.speed *= 0.8;
                break;
            case 'magnetic_storm':
                this.setScale(0.5); // smaller but faster
                this.speed *= 1.2;
                break;
        }

        // Enable physics body
        scene.physics.world.enable(this);
        scene.add.existing(this);

        // Set hitbox size
        this.body.setSize(this.width * 0.7, this.height * 0.7);

        // Apply visual effects
        this.applyVisualEffects();

        // Add particle effects
        this.addVisualEffects();

        // Add educational tooltip
        this.educationalInfo = this.getEducationalInfo();
    }

    applyVisualEffects() {
        switch (this.hazardType) {
            case 'solar_flare':
                this.setTint(0xffaa00);
                this.setAlpha(0.8);
                break;
            case 'radiation_wave':
                this.setTint(0x00ff00);
                this.setAlpha(0.7);
                break;
            case 'magnetic_storm':
                this.setTint(0x9900ff);
                this.setAlpha(0.9);
                break;
        }

        // Pulsing animation
        this.scene.tweens.add({
            targets: this,
            alpha: '-=0.2',
            scale: '-=0.05',
            duration: 800,
            yoyo: true,
            repeat: -1
        });
    }

    addVisualEffects() {
        const particles = this.scene.add.particles(this.hazardType);
        let emitterConfig = {
            lifespan: 1000,
            speed: { min: 20, max: 50 },
            scale: { start: 0.2, end: 0 },
            blendMode: 'ADD',
            follow: this
        };

        switch (this.hazardType) {
            case 'solar_flare':
                emitterConfig.tint = 0xff6600;
                break;
            case 'radiation_wave':
                emitterConfig.tint = 0x00ff00;
                break;
            case 'magnetic_storm':
                emitterConfig.tint = 0x9900ff;
                break;
        }

        particles.createEmitter(emitterConfig);
    }

    getEducationalInfo() {
        switch (this.hazardType) {
            case 'solar_flare':
                return {
                    title: "Solar Flare",
                    description: "A solar flare is a sudden flash of increased brightness on the Sun. They release massive amounts of energy, electromagnetic radiation, and charged particles.",
                    fact: "The largest solar flare ever recorded was in 2003, known as the Halloween Solar Storm."
                };
            case 'radiation_wave':
                return {
                    title: "Radiation Wave",
                    description: "Space radiation consists of high-energy particles that can damage spacecraft and be harmful to astronauts.",
                    fact: "Astronauts on the ISS receive over 10 times the radiation that we experience on Earth."
                };
            case 'magnetic_storm':
                return {
                    title: "Magnetic Storm",
                    description: "A geomagnetic storm is a temporary disturbance of Earth's magnetosphere caused by solar wind shock waves.",
                    fact: "Magnetic storms can cause beautiful auroras but also disrupt power grids and communications."
                };
            default:
                return {
                    title: "Space Hazard",
                    description: "Various hazards in space can threaten spacecraft and astronauts.",
                    fact: "Space is filled with micrometeoroids traveling at speeds up to 20,000 mph."
                };
        }
    }

    update(deltaFactor = 1) {
        if (!this.active) return;

        const player = this.scene.player;
        if (!player || !player.active) return;

        switch (this.hazardType) {
            case 'solar_flare':
                this.chasePlayer(player, deltaFactor);
                break;
            case 'radiation_wave':
                this.waveTowardPlayer(player, deltaFactor);
                break;
            case 'magnetic_storm':
                this.moveErratically(player, deltaFactor);
                break;
            default:
                this.chasePlayer(player, deltaFactor);
        }

        // Rotate hazard based on movement
        this.rotation = Math.atan2(this.body.velocity.y, this.body.velocity.x);
    }

    chasePlayer(player, deltaFactor = 1) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const dirX = dx / length;
        const dirY = dy / length;
        this.setVelocity(dirX * this.speed * deltaFactor, dirY * this.speed * deltaFactor);
    }

    waveTowardPlayer(player, deltaFactor = 1) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const dirX = dx / length;
        const dirY = dy / length;

        const waveAmplitude = 0.5;
        const waveFrequency = 0.005;
        const wave = Math.sin(this.scene.time.now * waveFrequency) * waveAmplitude;

        const perpX = -dirY;
        const perpY = dirX;

        this.setVelocity(
            (dirX + perpX * wave) * this.speed * deltaFactor,
            (dirY + perpY * wave) * this.speed * deltaFactor
        );
    }

    moveErratically(player, deltaFactor = 1) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        const dirX = dx / length;
        const dirY = dy / length;

        const randomX = (Math.random() - 0.5) * 0.5;
        const randomY = (Math.random() - 0.5) * 0.5;

        this.setVelocity(
            (dirX + randomX) * this.speed * deltaFactor,
            (dirY + randomY) * this.speed * deltaFactor
        );
    }

    showEducationalTooltip() {
        return this.educationalInfo;
    }
}
