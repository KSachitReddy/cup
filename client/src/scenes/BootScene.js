import Phaser from 'phaser';
import { SCENE_KEYS } from '../config/constants.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.BOOT });
  }

  init() {
    this.scale.pageAlignHorizontally = true;
    this.scale.pageAlignVertically = true;
  }

  create() {
    this.scene.start(SCENE_KEYS.PRELOAD);
  }
}
