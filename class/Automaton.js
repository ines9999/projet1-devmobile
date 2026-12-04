import Matrix2D from './Matrix2D.js';

// Classe du TP sur les automates : une grille de cellules (1 = vivante, 0 = morte)
// qui évolue selon des règles B/S (Birth / Survival)
export default class Automaton {

  constructor({ rows, cols, birth = [3], survival = [2, 3] }) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(rows, cols);
  }

  // Chaque cellule devient vivante avec la probabilité "prob" (entre 0 et 1)
  randomize(prob) {
    this.matrix.forEach((row, col) => {
      this.matrix.set(row, col, Math.random() < prob ? 1 : 0);
    });
  }

  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  // Calcule la génération suivante.
  // Les changements sont stockés puis appliqués après le parcours complet.
  applyRule() {
    const toSwitch = [];
    this.matrix.forEach((row, col) => {
      const neighbors = this.matrix.getNeighborhoodFlatTorusIndexes(row, col);
      const nbAlives = neighbors.filter(([r, c]) => this.isAlive(r, c)).length;
      const isAlive = this.isAlive(row, col);
      if (
        (isAlive && !this.survival.has(nbAlives))
        || (!isAlive && this.birth.has(nbAlives))
      ) toSwitch.push([row, col]);
    });
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

}
