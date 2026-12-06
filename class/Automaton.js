import Matrix2D from './Matrix2D.js';

// La grille du jeu : chaque case vaut 1 (vivante) ou 0 (morte)
export default class Automaton {

  // birth = nombres de voisins vivants qui font naître une case morte
  // survival = nombres de voisins vivants qui gardent une case en vie
  constructor({ rows, cols, birth = [3], survival = [2, 3] }) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(rows, cols);
  }

  // Remplit la grille au hasard
  // ex : prob = 0.55 → environ 55 % des cases deviennent vivantes
  randomize(prob) {
    this.matrix.forEach((row, col) => {
      this.matrix.set(row, col, Math.random() < prob ? 1 : 0);
    });
  }

  // La case est-elle vivante ?
  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  // Inverse la case : vivante → morte, morte → vivante
  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  // Fait avancer la grille d'un tour
  applyRule() {
    const toSwitch = []; // liste des cases à inverser

    this.matrix.forEach((row, col) => {
      // On compte combien des 8 voisins sont vivants
      const neighbors = this.matrix.getNeighborhoodFlatTorusIndexes(row, col);
      const nbAlives = neighbors.filter(([r, c]) => this.isAlive(r, c)).length;
      const isAlive = this.isAlive(row, col);

      // Vivante avec un mauvais nombre de voisins → elle meurt
      // Morte avec le bon nombre de voisins → elle naît
      if (
        (isAlive && !this.survival.has(nbAlives))
        || (!isAlive && this.birth.has(nbAlives))
      ) toSwitch.push([row, col]);
    });

    // On inverse seulement à la fin, sinon les cases déjà changées
    // fausseraient le comptage des cases suivantes
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

}