const sizeArray = [0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121];
const grid = document.getElementById('grid')
const slider = document.getElementById('slider')
const display = document.getElementById('slider-display');
const picker = document.getElementById('color-picker');
let size = 4;
let color = "black"
let mouseDown = false

document.body.onmousedown = () => (mouseDown = true)
document.body.onmouseup = () => (mouseDown = false)

slider.addEventListener('input', (e) => {
  const value = sizeArray[e.target.value];

  display.textContent = value;
  grid.innerHTML = '';
  setupGrid(value)
})

function setupGrid(size) {
  grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`
  grid.style.gridTemplateRows = `repeat(${size}, 1fr)`

  for (let i = 0; i < size * size; i++) {
    const gridElement = document.createElement('div')
    gridElement.classList.add('grid-element')
    gridElement.addEventListener('mouseover', changeColor)
    gridElement.addEventListener('mousedown', changeColor)
    grid.appendChild(gridElement)
  }
}

picker.addEventListener('input', (e) => {
  color = e.target.value;
})

function changeColor(e) {
    if (e.type === 'mouseover' && !mouseDown) return

    e.target.style.backgroundColor = color;
}

window.onload = () => {
    setupGrid(size**2)
}