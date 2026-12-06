import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import TerrainRenderer from './class/TerrainRenderer.js';
import PathFollower from './class/PathFollower.js';
import Circle from './class/Circle.js';
import Tweens from './class/Tweens.js';

/* Canvas */
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const message = document.querySelector('#message');

/* Grille adaptée au canvas */
const cellSize = 20;
const rows = Math.floor(canvas.height / cellSize);
const cols = Math.floor(canvas.width / cellSize);

const automaton = new AutomatonWithPathfinding({ rows, cols });
const renderer = new TerrainRenderer({ automaton, ctx, cellSize });
const tweens = new Tweens();

let follower;
let destination = null;

/* Crée un terrain et place le cercle sur une case libre au hasard */
function newTerrain() {
  tweens.deleteAll();
  automaton.generate(0.55, 8);
  destination = null;
  message.textContent = '';

  const startCell = automaton.getRandomFreeCell();
  const circle = new Circle({
    position: renderer.cellToPosition(startCell),
    radius: cellSize / 2 - 3,
    color: '#3a86ff',
  });
  follower = new PathFollower({ circle, cell: startCell, automaton, renderer, tweens });
}

newTerrain();

/* Choix de la destination */
canvas.addEventListener('pointerdown', event => {
  if (follower.isMoving()) return; // on ignore les clics pendant le trajet

  const cell = renderer.positionToCell(event.offsetX, event.offsetY);
  if (!automaton.isWalkable(cell.row, cell.col)) return; // hors grille ou mur

  if (follower.isAt(cell)) return; // déjà à destination : on ne fait rien

  destination = cell;
  message.textContent = '';

  automaton.flowFieldTo(cell.row, cell.col);

  if (automaton.getNextCell(follower.cell) === false) {
    message.textContent = 'Destination inaccessible';
    return;
  }
  follower.followFlow();
});

/* Personnalisation : bouton nouveau terrain */
document.querySelector('#new-terrain').addEventListener('click', newTerrain);

/* Boucle principale */
function update(dt) {
  tweens.update(dt);
}

function draw() {
  renderer.draw();
  renderer.drawDestination(destination);
  follower.circle.draw(ctx);
}

MainLoop
  .setUpdate(update)
  .setDraw(draw)
  .start();
