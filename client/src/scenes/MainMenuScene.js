import Phaser from 'phaser';
import { SCENE_KEYS, GAME_WIDTH, GAME_HEIGHT, COLORS } from '../config/constants.js';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.MAIN_MENU });
  }

  create() {
    const centerX = GAME_WIDTH / 2;
    const centerY = GAME_HEIGHT / 2;

    this.add
      .text(centerX, centerY - 60, 'CJP', {
        fontFamily: 'Georgia, serif',
        fontSize: '64px',
        color: COLORS.TEXT_PRIMARY
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY, 'Nandipur — Circle Maidan', {
        fontFamily: 'sans-serif',
        fontSize: '20px',
        color: COLORS.TEXT_MUTED
      })
      .setOrigin(0.5);

    this.add
      .text(centerX, centerY + 60, 'Milestone 1 scaffold — rendering pipeline online', {
        fontFamily: 'sans-serif',
        fontSize: '14px',
        color: COLORS.TEXT_MUTED
      })
      .setOrigin(0.5);
  }
}
