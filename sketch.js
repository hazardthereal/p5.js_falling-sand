let grid;
let colors;
let currentColor;
let w = 8;
let cols, rows;

function setup() {
  createCanvas(800, 600);
  cols = width / w;
  rows = height / w;
  grid = makeArray2D(cols, rows);
  colors = makeArray2D(cols, rows);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      grid[i][j] = 0;
      colors[i][j] = null;
    }
  }
}

function draw() {
  background(128);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      stroke(30);
      if (grid[i][j] === 1) {
        fill(colors[i][j]);
      } else {
        fill(128);
      }
      let x = i * w;
      let y = j * w;
      square(x, y, w);
    }
  }

  let nextGrid = makeArray2D(cols, rows);
  let nextColors = makeArray2D(cols, rows);
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let state = grid[i][j];
      if (state === 1) {
        let below = j < rows - 1 ? grid[i][j + 1] : 1;
        let belowLeft = (i > 0 && j < rows - 1) ? grid[i - 1][j + 1] : 1;
        let belowRight = (i < cols - 1 && j < rows - 1) ? grid[i + 1][j + 1] : 1;
        if (below === 0) {
          nextGrid[i][j + 1] = 1;
          nextColors[i][j + 1] = colors[i][j];
        } else if (belowLeft === 0) {
          nextGrid[i - 1][j + 1] = 1;
          nextColors[i - 1][j + 1] = colors[i][j];
        } else if (belowRight === 0) {
          nextGrid[i + 1][j + 1] = 1;
          nextColors[i + 1][j + 1] = colors[i][j];
        } else {
          nextGrid[i][j] = 1;
          nextColors[i][j] = colors[i][j];
        }
      }
    }
  }
  grid = nextGrid;
  colors = nextColors;
}

function mousePressed() {
  currentColor = color(random(255), random(255), random(255));
  let i = floor(mouseX / w);
  let j = floor(mouseY / w);
  if (grid[i][j] == 0) {

    if (i >= 0 && i < cols && j >= 0 && j < rows) {
      grid[i][j] = 1;
      colors[i][j] = currentColor;
    }
  }
}

function mouseReleased() {
  currentColor = null;
}

function mouseDragged() {
  let i = floor(mouseX / w);
  let j = floor(mouseY / w);
  if (grid[i][j] == 0) {
  if (i >= 0 && i < cols && j >= 0 && j < rows) {
    grid[i][j] = 1;
    if (currentColor) {
      colors[i][j] = currentColor;
    }
  }
}
}

function makeArray2D(cols, rows) {
  let arr = new Array(cols);
  for (let i = 0; i < cols; i++) {
    arr[i] = new Array(rows);
    for (let j = 0; j < rows; j++) {
      arr[i][j] = 0;
    }
  }
  return arr;

}
