import Automaton from './Automaton.js';

// Même grille que Automaton, avec en plus la recherche de chemin
// Ici : 1 = case libre, 0 = mur
export default class AutomatonWithPathfinding extends Automaton {

  constructor({ rows, cols }) {
    // On appelle le constructeur de Automaton avec la règle B678/S345678
    super({ rows, cols, birth: [6, 7, 8], survival: [3, 4, 5, 6, 7, 8] });
    this.flowMap = [];
  }

  // Crée le terrain : grille au hasard, puis 8 tours pour former des murs
  // S'il n'y a aucune case libre, on recommence
  generate(prob = 0.55, generations = 8) {
    do {
      this.randomize(prob);
      for (let i = 0; i < generations; i++) this.applyRule();
    } while (this.getFreeCells().length === 0);
    this.initFlowMap();
  }

  // La case existe-t-elle et est-elle libre ?
  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  // Liste de toutes les cases libres
  getFreeCells() {
    const cells = [];
    this.matrix.forEach((row, col) => {
      if (this.isAlive(row, col)) cells.push({ row, col });
    });
    return cells;
  }

  // Une case libre choisie au hasard (pour placer le cercle au début)
  getRandomFreeCell() {
    const cells = this.getFreeCells();
    return cells[Math.floor(Math.random() * cells.length)];
  }

  // Les cases voisines où le cercle peut aller (8 directions)
  getWalkableNeighbors({ row, col }) {
    const neighbors = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue; // on saute la case elle-même

        const next = { row: row + dRow, col: col + dCol };
        if (!this.isWalkable(next.row, next.col)) continue; // mur ou hors grille

        // En diagonale, on ne passe pas si un mur bloque le coin
        const isDiagonal = dRow !== 0 && dCol !== 0;
        if (isDiagonal && (!this.isWalkable(row + dRow, col) || !this.isWalkable(row, col + dCol))) continue;

        neighbors.push(next);
      }
    }
    return neighbors;
  }

  // code prof: Met false dans toutes les cases de la flowMap
  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  // code prof: Part de la destination et s'étend case par case
  // Chaque case retient la case voisine qui la rapproche de la destination
  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

  // La prochaine case où aller, ou false (arrivé ou impossible)
  getNextCell({ row, col }) {
    return this.flowMap[row][col];
  }

}