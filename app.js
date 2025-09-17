
document.addEventListener('DOMContentLoaded', () => {
  const cells = document.querySelectorAll('.cell');
  const scoreXE1 = document.getElementById('scoreX');
  const scoreOE1 = document.getElementById('scoreO');

  const resetBtn = document.getElementById('resetBtn');
  const updateBtn = document.getElementById('updateBtn');
  const message = document.getElementById('message');


  const arrWin = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [3, 4, 5],
    [1, 4, 7],
    [2, 4, 6],
    [6, 7, 8],
    [2, 5, 8],
  ];

  const xWin = [];
  const oWin = [];

  let xScore = 0;
  let oScore = 0;

  let currentPlayer = 'X';
  let gameOwer = false;

  function getWinningCombo(playerMoves) {
    return arrWin.find(combo => combo.every(i => playerMoves.includes(i)));
  }

  cells.forEach((cell) => {
    cell.addEventListener('click', () => {
      if (gameOwer) return;
      if (cell.textContent !== '') return;

      cell.textContent = currentPlayer;
      const index = parseInt(cell.dataset.index);

      if (currentPlayer ==='X') {
        xWin.push(index);
      } else {
        oWin.push(index);
      }

      const xCombo = getWinningCombo(xWin);
      const oCombo = getWinningCombo(oWin);

      if (xCombo) {
        message.textContent = 'Х выиграл !';
        xScore++;
        scoreXE1.textContent = xScore;
        gameOwer = true;
        xCombo.forEach(i => cells[i].classList.add('win'));
      } else if (oCombo) {
        message.textContent = 'О выиграл !';
        oScore++;
        scoreOE1.textContent = oScore;
        gameOwer = true;
        oCombo.forEach(i => cells[i].classList.add('win'));
      } else if (xWin.length + oWin.length === 9) {
        message.textContent = 'Ничья !';
        gameOwer = true;
      }

      if (!gameOwer) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      }
    })

    // Button
    resetBtn.addEventListener('click', () => {
      cells.forEach(c => {
        c.textContent = '';
        c.classList.remove('win')
      });
      xWin.length = 0;
      oWin.length = 0;
      gameOwer = false;
      currentPlayer = 'X';
      xScore = 0;
      oScore = 0;
      scoreXE1.textContent = xScore;
      scoreOE1.textContent = oScore;
      message.textContent = '';
    });

    updateBtn.addEventListener('click', () => {
      cells.forEach(c => {
        c.textContent = '';
        c.classList.remove('win');
      });
      xWin.length = 0;
      oWin.length = 0;
      gameOwer = false;
      currentPlayer = 'X';
      message.textContent = '';
    });
  });
})











