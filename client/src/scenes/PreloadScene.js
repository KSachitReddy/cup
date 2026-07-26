import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS } from '../config/constants.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.PRELOAD });
  }

  preload() {
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    const box = this.add.graphics();
    box.lineStyle(2, COLORS.CIVIC_ACCENT, 1);
    box.strokeRect(centerX - 160, centerY - 10, 320, 20);

    const bar = this.add.graphics();

    this.load.on('progress', (value) => {
      bar.clear();
      bar.fillStyle(COLORS.CIVIC_ACCENT, 1);
      bar.fillRect(centerX - 156, centerY - 6, 312 * value, 12);
    });

    // No real asset manifest exists yet (Milestone 1 scope) — this scene exists
    // to prove the load pipeline works and to give future milestones a place
    // to register real sprite/tilemap/audio loads.
  }

  create() {
    this.scene.start(SCENE_KEYS.MAIN_MENU);
  }
}
