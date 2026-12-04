import Automaton from './Automaton.js';

// Hérite de Automaton et ajoute la recherche de chemin.
// Cellule à 1 = libre, cellule à 0 = mur.
export default class AutomatonWithPathfinding extends Automaton {

  constructor({ rows, cols }) {
    // Règle imposée pour le terrain : B678/S345678
    super({ rows, cols, birth: [6, 7, 8], survival: [3, 4, 5, 6, 7, 8] });
    this.flowMap = [];
  }

  // Crée le terrain : aléatoire à 55 %, puis 8 générations.
  // On recommence s'il n'y a aucune cellule libre.
  generate(prob = 0.55, generations = 8) {
    do {
      this.randomize(prob);
      for (let i = 0; i < generations; i++) this.applyRule();
    } while (this.getFreeCells().length === 0);
    this.initFlowMap();
  }

  // Vrai si la case est dans la grille ET libre
  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  getFreeCells() {
    const cells = [];
    this.matrix.forEach((row, col) => {
      if (this.isAlive(row, col)) cells.push({ row, col });
    });
    return cells;
  }

  getRandomFreeCell() {
    const cells = this.getFreeCells();
    return cells[Math.floor(Math.random() * cells.length)];
  }

  // Les 8 voisins (Moore) libres, sans passer par les bords.
  // Une diagonale n'est permise que si les 2 cases qui la bordent sont libres.
  getWalkableNeighbors({ row, col }) {
    const neighbors = [];
    for (let dRow = -1; dRow <= 1; dRow++) {
      for (let dCol = -1; dCol <= 1; dCol++) {
        if (dRow === 0 && dCol === 0) continue;

        const next = { row: row + dRow, col: col + dCol };
        if (!this.isWalkable(next.row, next.col)) continue;

        const isDiagonal = dRow !== 0 && dCol !== 0;
        if (isDiagonal && (!this.isWalkable(row + dRow, col) || !this.isWalkable(row, col + dCol))) continue;

        neighbors.push(next);
      }
    }
    return neighbors;
  }

  // Code fourni : remplit la flowMap avec false partout
  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  // Code fourni : parcours en largeur (BFS) depuis la destination.
  // Chaque case retient la case voisine par laquelle on rejoint la destination.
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

  // Prochaine case à rejoindre depuis (row, col), ou false
  getNextCell({ row, col }) {
    return this.flowMap[row][col];
  }

}
