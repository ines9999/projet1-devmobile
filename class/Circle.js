import Vector2D from './Vector2D.js';

// Le cercle du TP 1 : il se dessine, et ce sont les tweens qui le déplacent
export default class Circle {

  constructor({ position, radius, color }) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('Position must be a Vector2D instance');

    this.position = position;
    this.radius = radius;
    this.color = color;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

}