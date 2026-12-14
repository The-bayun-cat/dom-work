import './styles.css';
import characterImg from '/pic/goblin.png';

// 1. Создаём игровое поле 4x4
const board = document.getElementById('game-board');
const cells = [];

for (let i = 0; i < 16; i++) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  cell.dataset.index = i;
  board.appendChild(cell);
  cells.push(cell);
}

// 2. Создаём изображение персонажа
const img = document.createElement('img');
img.src = characterImg;
img.alt = 'Персонаж';

// 3. Случайная начальная позиция
let currentIndex = Math.floor(Math.random() * 16);
cells[currentIndex].appendChild(img);

// 4. Функция случайного перемещения (исключая текущую позицию)
function moveToRandomCell() {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * 16);
  } while (newIndex === currentIndex);

  // ✅ Ключевой момент: appendChild автоматически перемещает узел
  // Не нужно вызывать removeChild!
  cells[newIndex].appendChild(img);
  currentIndex = newIndex;
}

// 5. Запускаем перемещение каждые 1 секунду
setInterval(moveToRandomCell, 1000);