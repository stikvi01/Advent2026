
const box1 = document.getElementById("doorBox1");
const box2 = document.getElementById("doorBox2");
const box3 = document.getElementById("doorBox3");
const box4 = document.getElementById("doorBox4");
const box5 = document.getElementById("doorBox5");
const box6 = document.getElementById("doorBox6");
const box7 = document.getElementById("doorBox7");
const box8 = document.getElementById("doorBox8");
const box9 = document.getElementById("doorBox9");
const box10 = document.getElementById("doorBox10");
const box11 = document.getElementById("doorBox11");
const box12 = document.getElementById("doorBox12");
const box13 = document.getElementById("doorBox13");
const box14 = document.getElementById("doorBox14");
const box15 = document.getElementById("doorBox15");
const box16 = document.getElementById("doorBox16");
const box17 = document.getElementById("doorBox17");
const box18 = document.getElementById("doorBox18");
const box19 = document.getElementById("doorBox19");
const box20 = document.getElementById("doorBox20");
const box21 = document.getElementById("doorBox21");
const box22 = document.getElementById("doorBox22");
const box23 = document.getElementById("doorBox23");
const box24 = document.getElementById("doorBox24");

let dayone = localStorage.getItem('dayone')
let daytwo = localStorage.getItem('daytwo')
let daythree = localStorage.getItem('daythree')
let dayfour = localStorage.getItem('dayfour')
let dayfive = localStorage.getItem('dayfive')
let daysix = localStorage.getItem('daysix')
let dayseven = localStorage.getItem('dayseven')
let dayeigth = localStorage.getItem('dayeigth')
let daynine = localStorage.getItem('daynine')
let dayten = localStorage.getItem('dayten')
let dayeleven = localStorage.getItem('dayeleven')
let daytwelve = localStorage.getItem('daytwelve')
let daythirteen = localStorage.getItem('daythirteen')
let dayfouteen = localStorage.getItem('dayfouteen')
let dayfifteen = localStorage.getItem('dayfifteen')
let daysixteen = localStorage.getItem('daysixteen')
let dayseventeen = localStorage.getItem('dayseventeen')
let dayeithteen = localStorage.getItem('dayeithteen')
let dayninteen = localStorage.getItem('dayninteen')
let daytwenty = localStorage.getItem('daytwenty')
let daytwentyone = localStorage.getItem('daytwentyone')
let daytwentytwo = localStorage.getItem('daytwentytwo')
let daytwentythree = localStorage.getItem('daytwentythree')
let daytwentyfour = localStorage.getItem('daytwentyfour')

const sudokuWrap = document.getElementById('sudokuWrap');

for (let d = 1; d <= 24; d++) {
    if (localStorage.getItem("day" + d)) {
        document.getElementById("doorBox" + d).classList.add("open");
    }
}

const DAY1_PUZZLE = [
    [1, 0, 0, 0, 5, 0],
    [0, 5, 6, 0, 0, 3],
    [2, 0, 0, 5, 0, 0],
    [0, 0, 4, 0, 3, 1],
    [3, 0, 0, 6, 0, 0],
    [0, 4, 0, 0, 1, 2]
];
const DAY2_PUZZLE = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 0, 3, 1, 4],
    [1, 0, 0, 5, 0, 0],
    [0, 0, 4, 0, 0, 2],
    [4, 5, 6, 0, 0, 0],
    [0, 0, 0, 0, 0, 0]
];
const DAY3_PUZZLE = [
    [0, 0, 0, 0, 0, 3],
    [0, 2, 0, 0, 0, 6],
    [0, 0, 0, 0, 3, 0],
    [0, 1, 4, 0, 0, 0],
    [0, 3, 0, 0, 0, 5],
    [0, 0, 0, 0, 4, 0]
];
const DAY4_PUZZLE = [
    [0, 0, 0, 2, 0, 5],
    [0, 0, 2, 6, 4, 0],
    [0, 3, 0, 0, 0, 2],
    [6, 0, 0, 0, 5, 0],
    [0, 4, 1, 5, 0, 0],
    [2, 0, 6, 0, 0, 0]
];
const DAY5_PUZZLE = [
    [0, 0, 4, 0, 0, 0],
    [0, 0, 0, 2, 3, 0],
    [3, 0, 0, 0, 6, 0],
    [0, 6, 0, 0, 0, 2],
    [0, 2, 1, 0, 0, 0],
    [0, 0, 0, 5, 0, 0]
];
const DAY6_PUZZLE = [
    [3, 1, 0, 4, 6, 0],
    [0, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0, 6],
    [2, 0, 0, 5, 0, 0],
    [0, 0, 3, 0, 0, 0],
    [0, 4, 2, 0, 1, 3]
];
const DAY7_PUZZLE = [
    [0, 1, 0, 0, 4, 3],
    [0, 6, 0, 0, 0, 0],
    [0, 4, 3, 2, 0, 0],
    [0, 0, 6, 4, 3, 0],
    [0, 0, 0, 0, 5, 0],
    [6, 3, 0, 0, 2, 0]
];
const DAY8_PUZZLE = [
    [0, 0, 0, 2, 0, 5],
    [0, 0, 2, 6, 4, 0],
    [0, 3, 0, 0, 0, 2],
    [6, 0, 0, 0, 5, 0],
    [0, 4, 1, 5, 0, 0],
    [2, 0, 6, 0, 0, 0]
];
const DAY9_PUZZLE = [
    [0, 0, 0, 0, 0, 3],
    [0, 2, 0, 0, 0, 6],
    [0, 0, 0, 0, 3, 0],
    [0, 1, 4, 0, 0, 0],
    [0, 3, 0, 0, 0, 5],
    [5, 0, 0, 0, 4, 0]
];
const DAY10_PUZZLE = [
    [5, 6, 0, 0, 3, 2],
    [0, 2, 3, 4, 0, 5],
    [0, 5, 0, 3, 1, 0],
    [3, 0, 0, 0, 5, 4],
    [2, 0, 0, 0, 0, 1],
    [6, 0, 0, 0, 0, 0]
];
const DAY11_PUZZLE = [
    [1, 6, 5, 0, 0, 0],
    [0, 4, 0, 0, 0, 0],
    [4, 0, 0, 0, 3, 0],
    [0, 2, 0, 0, 0, 5],
    [0, 0, 0, 0, 6, 0],
    [0, 0, 0, 2, 4, 1]
];
const DAY12_PUZZLE = [
    [0, 0, 4, 0, 0, 0],
    [0, 0, 0, 2, 3, 0],
    [3, 0, 0, 0, 6, 0],
    [0, 6, 0, 0, 0, 2],
    [0, 2, 1, 0, 0, 0],
    [0, 0, 0, 5, 0, 0]
];
const DAY13_PUZZLE = [
    [0, 0, 0, 4, 3, 0],
    [4, 3, 0, 0, 0, 5],
    [0, 0, 5, 3, 0, 2],
    [0, 0, 6, 0, 0, 0],
    [2, 6, 0, 0, 0, 3],
    [0, 1, 0, 0, 4, 0]
];
const DAY14_PUZZLE = [
    [1, 0, 0, 0, 5, 0],
    [0, 5, 6, 0, 0, 3],
    [2, 0, 0, 5, 0, 0],
    [0, 0, 4, 0, 3, 1],
    [3, 0, 0, 6, 0, 0],
    [0, 4, 0, 0, 1, 2]
];
const DAY15_PUZZLE = [
    [1, 4, 0, 0, 6, 0],
    [2, 6, 0, 4, 0, 0],
    [0, 0, 0, 5, 4, 6],
    [4, 0, 6, 3, 1, 0],
    [0, 2, 4, 0, 0, 3],
    [5, 0, 1, 0, 2, 0]
];
const DAY16_PUZZLE = [
    [0, 0, 3, 0, 5, 0],
    [2, 4, 5, 0, 3, 0],
    [0, 0, 0, 0, 6, 2],
    [1, 2, 0, 0, 0, 0],
    [0, 5, 0, 3, 1, 6],
    [0, 6, 0, 4, 0, 0]
];
const DAY17_PUZZLE = [
    [5, 0, 1, 0, 4, 2],
    [0, 2, 4, 0, 0, 1],
    [0, 1, 0, 4, 5, 0],
    [4, 0, 5, 1, 0, 0],
    [0, 4, 0, 6, 3, 0],
    [6, 0, 3, 0, 1, 4]
];
const DAY18_PUZZLE = [
    [0, 0, 5, 0, 2, 3],
    [1, 3, 0, 4, 0, 0],
    [6, 0, 3, 2, 5, 0],
    [0, 5, 4, 3, 0, 0],
    [0, 2, 0, 0, 4, 1],
    [5, 0, 0, 6, 3, 2]
];
const DAY19_PUZZLE = [
    [4, 5, 0, 2, 3, 0],
    [3, 0, 6, 0, 0, 1],
    [2, 0, 5, 0, 0, 3],
    [0, 4, 0, 0, 2, 5],
    [6, 0, 2, 5, 0, 4],
    [0, 1, 4, 3, 0, 0]
];
const DAY20_PUZZLE = [
    [0, 0, 0, 6, 0, 1],
    [0, 0, 0, 0, 4, 0],
    [0, 0, 3, 0, 0, 0],
    [0, 4, 0, 0, 1, 0],
    [3, 0, 4, 0, 0, 6],
    [0, 0, 1, 0, 2, 3]
];
const DAY21_PUZZLE = [
    [0, 0, 2, 0, 1, 0],
    [0, 0, 0, 2, 0, 0],
    [0, 0, 0, 0, 0, 0],
    [2, 4, 6, 0, 0, 1],
    [5, 0, 0, 0, 6, 0],
    [0, 1, 0, 3, 0, 5]
];
const DAY22_PUZZLE = [
    [0, 6, 0, 0, 2, 0],
    [5, 0, 0, 6, 0, 0],
    [0, 0, 0, 0, 0, 2],
    [0, 2, 3, 0, 0, 0],
    [1, 0, 4, 0, 0, 0],
    [0, 3, 0, 4, 1, 0]
];
const DAY23_PUZZLE = [
    [2, 0, 0, 0, 0, 6],
    [4, 0, 0, 0, 3, 0],
    [0, 0, 0, 0, 6, 0],
    [6, 0, 0, 3, 0, 0],
    [0, 0, 5, 0, 0, 2],
    [0, 0, 0, 4, 0, 0]
];
const DAY24_PUZZLE = [
    [0, 0, 0, 6, 0, 1],
    [0, 0, 0, 0, 4, 0],
    [0, 0, 3, 0, 0, 0],
    [0, 4, 0, 0, 1, 0],
    [3, 0, 4, 0, 0, 6],
    [0, 0, 1, 0, 2, 3]
];


const PUZZLES = {
    1: DAY1_PUZZLE,   2: DAY2_PUZZLE,   3: DAY3_PUZZLE,   4: DAY4_PUZZLE,
    5: DAY5_PUZZLE,   6: DAY6_PUZZLE,   7: DAY7_PUZZLE,   8: DAY8_PUZZLE,
    9: DAY9_PUZZLE,   10: DAY10_PUZZLE, 11: DAY11_PUZZLE, 12: DAY12_PUZZLE,
    13: DAY13_PUZZLE, 14: DAY14_PUZZLE, 15: DAY15_PUZZLE, 16: DAY16_PUZZLE,
    17: DAY17_PUZZLE, 18: DAY18_PUZZLE, 19: DAY19_PUZZLE, 20: DAY20_PUZZLE,
    21: DAY21_PUZZLE, 22: DAY22_PUZZLE, 23: DAY23_PUZZLE, 24: DAY24_PUZZLE
};

function openCanvas(day) {
    modal.classList.add('open');

    if (PUZZLES[day]) {
        canvas.style.display = 'none';
        sudokuWrap.style.display = 'block';
        runGame(PUZZLES[day], day);
        return;
    }

}

function closeCanvas() {
    modal.classList.remove('open');
}


const modal = document.getElementById('canvasModal');
const canvas = document.getElementById('dayCanvas');
const ctx = canvas.getContext('2d');


function closeCanvas() {
    modal.classList.remove('open');
}

// Attach to every door
document.querySelectorAll('[id^="doorBox"]').forEach(box => {
    box.addEventListener('click', () => {
        const day = box.id.replace('doorBox', '');
        openCanvas(day);
    });
});

document.getElementById('closeModal').addEventListener('click', closeCanvas);
modal.addEventListener('click', e => {
    if (e.target === modal) closeCanvas();   // click outside to close
});

const GRID = { size: 6, boxRows: 2, boxCols: 3 };

function isValidMove(board, row, col, num, cfg) {
    for (let i = 0; i < cfg.size; i++) {
        if (board[row][i] === num) return false;
        if (board[i][col] === num) return false;
    }
    const startRow = Math.floor(row / cfg.boxRows) * cfg.boxRows;
    const startCol = Math.floor(col / cfg.boxCols) * cfg.boxCols;
    for (let i = startRow; i < startRow + cfg.boxRows; i++)
        for (let j = startCol; j < startCol + cfg.boxCols; j++)
            if (board[i][j] === num) return false;
    return true;
}

function findEmptyCell(board, cfg) {
    for (let r = 0; r < cfg.size; r++)
        for (let c = 0; c < cfg.size; c++)
            if (board[r][c] === 0) return [r, c];
    return null;
}

function solveHelper(board, cfg) {
    const empty = findEmptyCell(board, cfg);
    if (!empty) return true;
    const [row, col] = empty;
    for (let num = 1; num <= cfg.size; num++) {
        if (isValidMove(board, row, col, num, cfg)) {
            board[row][col] = num;
            if (solveHelper(board, cfg)) return true;
            board[row][col] = 0;
        }
    }
    return false;
}

function solveSudoku(board, cfg) {
    const solved = JSON.parse(JSON.stringify(board));
    solveHelper(solved, cfg);
    return solved;
}

// Returns "incomplete", "wrong" or "correct"
function checkBoard(board, cfg) {
    if (board.some(row => row.includes(0))) return "incomplete";
    const copy = JSON.parse(JSON.stringify(board));
    for (let r = 0; r < cfg.size; r++) {
        for (let c = 0; c < cfg.size; c++) {
            const num = copy[r][c];
            copy[r][c] = 0;
            const ok = isValidMove(copy, r, c, num, cfg);
            copy[r][c] = num;
            if (!ok) return "wrong";
        }
    }
    return "correct";
}

function renderGrid(container, board, given, cfg) {
    container.innerHTML = '';
    board.forEach((row, r) => {
        const rowEl = document.createElement('div');
        rowEl.classList.add('row');
        row.forEach((val, c) => {
            const cell = document.createElement('input');
            cell.classList.add('cell');
            cell.classList.add((r + c) % 2 === 0 ? 'lightBackground' : 'darkBackground');
            if (given[r][c] !== 0) cell.classList.add('given');

            if ((c + 1) % cfg.boxCols === 0) cell.classList.add(c === cfg.size - 1 ? 'edgeRight' : 'boxRight');
            if ((r + 1) % cfg.boxRows === 0) cell.classList.add(r === cfg.size - 1 ? 'edgeBottom' : 'boxBottom');
            if (c === 0) cell.classList.add('edgeLeft');
            if (r === 0) cell.classList.add('edgeTop');

            cell.type = 'text';
            cell.maxLength = 1;
            cell.inputMode = 'numeric';
            cell.value = val !== 0 ? val : '';
            if (given[r][c] !== 0) cell.readOnly = true;

            cell.addEventListener('input', () => {
                const n = Number(cell.value);
                if (!Number.isInteger(n) || n < 1 || n > cfg.size) cell.value = '';
            });
            rowEl.appendChild(cell);
        });
        container.appendChild(rowEl);
    });
}

function readBoard(container, cfg) {
    const cells = container.querySelectorAll('.cell');
    const board = [];
    for (let r = 0; r < cfg.size; r++) {
        const row = [];
        for (let c = 0; c < cfg.size; c++) {
            const v = cells[r * cfg.size + c].value;
            row.push(v === '' ? 0 : Number(v));
        }
        board.push(row);
    }
    return board;
}

function runGame(puzzle, day, cfg = GRID) {
    const container = document.getElementById("container");
    const message = document.getElementById("message");

    function reset() {
        message.textContent = '';
        renderGrid(container, puzzle, puzzle, cfg);
    }

    /* document.getElementById("solveButton").onclick = () => {
         const solved = solveSudoku(puzzle, cfg);
         console.table(solved);
         renderGrid(container, solved, puzzle, cfg);
     };*/

    document.getElementById("resetButton").onclick = reset;

    document.getElementById("checkButton").onclick = () => {
        const entered = readBoard(container, cfg);
        const result = checkBoard(entered, cfg);

        if (result === "correct") {
            closeCanvas();
            document.getElementById("doorBox" + day).classList.add("open");
            localStorage.setItem("day" + day, "1");
        } else {
            message.textContent =
                result === "wrong" ? "Try again" : "Fill in every cell first";
        }
    };
    reset();
}


