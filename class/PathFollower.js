// Fait avancer un cercle case par case en suivant la flowMap, avec des tweens
export default class PathFollower {

  constructor({ circle, cell, automaton, renderer, tweens, speed = 0.15 }) {
    this.circle = circle;
    this.cell = cell;            // case actuelle { row, col }
    this.automaton = automaton;
    this.renderer = renderer;
    this.tweens = tweens;
    this.speed = speed;          // en pixels par milliseconde
    this.currentTween = null;    // une seule tween de déplacement à la fois
  }

  isMoving() {
    return this.currentTween !== null;
  }

  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  // Avance vers la case suivante, puis recommence jusqu'à false (= arrivé)
  followFlow() {
    const next = this.automaton.getNextCell(this.cell);
    if (next === false) {
      this.currentTween = null;
      return;
    }

    const start = this.circle.position.clone();
    const end = this.renderer.cellToPosition(next);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const duration = distance / this.speed; // une diagonale dure plus longtemps

    this.currentTween = this.tweens.create({
      from: 0,
      to: 1,
      dur: duration,
      ease: 'linear',
      animate: progress => {
        this.circle.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = next;
        this.followFlow();
      },
    });
  }

}
