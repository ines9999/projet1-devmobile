import Vector2D from './Vector2D.js';

// Classe du premier TP : un cercle qu'on peut dessiner et déplacer
export default class Circle {

  constructor({ position, radius, color, velocity = new Vector2D() }) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('Position must be a Vector2D instance');
    if (!Vector2D.isVector2D(velocity)) throw new TypeError('Velocity must be a Vector2D instance');

    this.position = position;
    this.radius = radius;
    this.color = color;
    this.velocity = velocity;
  }

  // Déplacement par vélocité (TP 1). Pas utilisé dans ce projet :
  // ici, seules les tweens déplacent le cercle.
  update(dt) {
    const deltaPosition = this.velocity.clone().multiply(dt);
    this.position.add(deltaPosition);
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

}
