import Vector2D from './Vector2D.js';

// S'occupe de l'affichage de la grille et des conversions case <-> pixels
export default class TerrainRenderer {

  constructor({ automaton, ctx, cellSize, colorFree = '#e8e4d8', colorWall = '#2b2d42', colorDestination = 'tomato' }) {
    this.automaton = automaton;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.colorFree = colorFree;
    this.colorWall = colorWall;
    this.colorDestination = colorDestination;
  }

  // Case -> position en pixels (centre de la case)
  cellToPosition({ row, col }) {
    return new Vector2D({
      x: col * this.cellSize + this.cellSize / 2,
      y: row * this.cellSize + this.cellSize / 2,
    });
  }

  // Position en pixels -> case
  positionToCell(x, y) {
    return {
      row: Math.floor(y / this.cellSize),
      col: Math.floor(x / this.cellSize),
    };
  }

  draw() {
    this.automaton.matrix.forEach((row, col) => {
      this.ctx.fillStyle = this.automaton.isAlive(row, col) ? this.colorFree : this.colorWall;
      this.ctx.fillRect(col * this.cellSize, row * this.cellSize, this.cellSize, this.cellSize);
    });
  }

  drawDestination(cell) {
    if (!cell) return;
    this.ctx.strokeStyle = this.colorDestination;
    this.ctx.lineWidth = 3;
    this.ctx.strokeRect(
      cell.col * this.cellSize + 2, cell.row * this.cellSize + 2,
      this.cellSize - 4, this.cellSize - 4
    );
  }

}
