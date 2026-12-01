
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

const ans2 = document.getElementById("ans2");
const ans3 = document.getElementById("ans3");
const ans4 = document.getElementById("ans4");
const ans5 = document.getElementById("ans5");
const ans6 = document.getElementById("ans6");
const ans7 = document.getElementById("ans7");
const ans8 = document.getElementById("ans8");
const ans9 = document.getElementById("ans9");
const ans10 = document.getElementById("ans10");
const ans11 = document.getElementById("ans11");
const ans12 = document.getElementById("ans12");
const ans13 = document.getElementById("ans13");
const ans14 = document.getElementById("ans14");
const ans15 = document.getElementById("ans15");
const ans16 = document.getElementById("ans16");
const ans17 = document.getElementById("ans17");
const ans18 = document.getElementById("ans18");
const ans19 = document.getElementById("ans19");
const ans20 = document.getElementById("ans20");
const ans21 = document.getElementById("ans21");
const ans22 = document.getElementById("ans22");
const ans23 = document.getElementById("ans23");
const ans24 = document.getElementById("ans24");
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

const DAY1_PUZZLE = [
    [1, 0, 0, 0, 5, 0],
    [0, 5, 6, 0, 0, 3],
    [2, 0, 0, 5, 0, 0],
    [0, 0, 4, 0, 3, 1],
    [3, 0, 0, 6, 0, 0],
    [0, 4, 0, 0, 1, 2]
];

function openCanvas(day) {
    modal.classList.add('open');
  
    if (day === "1") {
        // Day 1: show the Sudoku instead of the picture
        canvas.style.display = 'none';
        sudokuWrap.style.display = 'block';
        runGame(DAY1_PUZZLE);
        return;
      
        let dayone = readBoard(container, GRID);
        let result = checkBoard(dayone, GRID);
        
        if (dayone === result) {
            modal.classList.remove('open');
            box1.classList.add("open"); // or toggle if you prefer
        }
    }

    // Other days: show the picture as before
    sudokuWrap.style.display = 'none';
    canvas.style.display = 'block';

    const img = new Image();
    img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.font = '48px sans-serif';
        ctx.fillStyle = 'white';
        ctx.fillText('Day ' + day, 30, 70);
    };
    img.src = `advent/Day_${day}.jpg`;
}

function closeCanvas() {
    modal.classList.remove('open');
}



/*if (daytwo === "16") {
    box2.classList.add("open"); // or toggle if you prefer
}

ans2.addEventListener("input", () => {
    if (ans2.value === "16") {
        box2.classList.add("open");
        localStorage.setItem('daytwo', ans2.value);
    };


});
if (daythree === "13") {
    box3.classList.add("open"); // or toggle if you prefer
}
ans3.addEventListener("input", () => {


    if (ans3.value === "13") {
        box3.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daythree', ans3.value);
    }

});
if (dayfour === "6") {
    box4.classList.add("open"); // or toggle if you prefer
}
ans4.addEventListener("input", () => {
    console.log(ans.value);

    if (ans4.value === "6") {
        box4.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayfour', ans4.value);
    }
});
if (dayfive === "20") {
    box5.classList.add("open"); // or toggle if you prefer
}
ans5.addEventListener("input", () => {
    console.log(ans.value);

    if (ans5.value === "20") {
        box5.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayfive', ans5.value);
    }
});
if (daysix === "1") {
    box6.classList.add("open"); // or toggle if you prefer
}
ans6.addEventListener("input", () => {
    console.log(ans.value);

    if (ans6.value === "1") {
        box6.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daysix', ans6.value);
    }
});
if (dayseven === "26") {
    box7.classList.add("open"); // or toggle if you prefer
}
ans7.addEventListener("input", () => {
    console.log(ans.value);

    if (ans7.value === "26") {
        box7.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayseven', ans7.value);
    }
});
if (dayeigth === "6") {
    box8.classList.add("open"); // or toggle if you prefer
}
ans8.addEventListener("input", () => {
    console.log(ans.value);

    if (ans8.value === "6") {
        box8.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayeigth', ans8.value);
    }
});
if (daynine === "24") {
    box9.classList.add("open"); // or toggle if you prefer
}
ans9.addEventListener("input", () => {
    console.log(ans.value);

    if (ans9.value === "24") {
        box9.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daynine', ans9.value);
    }
});
if (dayten === "32") {
    box10.classList.add("open"); // or toggle if you prefer
}
ans10.addEventListener("input", () => {
    console.log(ans.value);

    if (ans10.value === "32") {
        box10.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayten', ans10.value);
    }
});
if (dayeleven === "18") {
    box11.classList.add("open"); // or toggle if you prefer
}
ans11.addEventListener("input", () => {
    console.log(ans.value);

    if (ans11.value === "18") {
        box11.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayeleven', ans11.value);
    }
});
if (daytwelve === "48") {
    box12.classList.add("open"); // or toggle if you prefer
}
ans12.addEventListener("input", () => {
    console.log(ans.value);

    if (ans12.value === "48") {
        box12.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwelve', ans12.value);
    }
});
if (daythirteen === "7") {
    box13.classList.add("open"); // or toggle if you prefer
}
ans13.addEventListener("input", () => {
    console.log(ans.value);

    if (ans13.value === "7") {
        box13.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daythirteen', ans13.value);
    }
});
if (dayfouteen === "32") {
    box14.classList.add("open"); // or toggle if you prefer
}
ans14.addEventListener("input", () => {
    console.log(ans.value);

    if (ans14.value === "32") {
        box14.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayfouteen', ans14.value);
    }
});
if (dayfifteen === "72") {
    box15.classList.add("open"); // or toggle if you prefer
}
ans15.addEventListener("input", () => {
    console.log(ans.value);

    if (ans15.value === "72") {
        box15.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayfifteen', ans15.value);
    }
});
if (daysixteen === "19") {
    box16.classList.add("open"); // or toggle if you prefer
}
ans16.addEventListener("input", () => {
    console.log(ans.value);

    if (ans16.value === "19") {
        box16.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daysixteen', ans16.value);
    }
});
if (dayseventeen === "6") {
    box17.classList.add("open"); // or toggle if you prefer
}
ans17.addEventListener("input", () => {
    console.log(ans.value);

    if (ans17.value === "6") {
        box17.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayseventeen', ans17.value);
    }
});
if (dayeithteen === "23") {
    box18.classList.add("open"); // or toggle if you prefer
}
ans18.addEventListener("input", () => {
    console.log(ans.value);

    if (ans18.value === "23") {
        box18.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayeithteen', ans18.value);
    }
});
if (dayninteen === "27") {
    box19.classList.add("open"); // or toggle if you prefer
}
ans19.addEventListener("input", () => {
    console.log(ans.value);

    if (ans19.value === "27") {
        box19.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('dayninteen', ans19.value);
    }
});
if (daytwenty === "6") {
    box20.classList.add("open"); // or toggle if you prefer
}
ans20.addEventListener("input", () => {
    console.log(ans.value);

    if (ans20.value === "6") {
        box20.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwenty', ans20.value);
    }
});
if (daytwentyone === "18") {
    box21.classList.add("open"); // or toggle if you prefer
}
ans21.addEventListener("input", () => {
    console.log(ans.value);

    if (ans21.value === "18") {
        box21.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwentyone', ans21.value);
    }
});
if (daytwentytwo === "15") {
    box22.classList.add("open"); // or toggle if you prefer
}
ans22.addEventListener("input", () => {
    console.log(ans.value);

    if (ans22.value === "15") {
        box22.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwentytwo', ans22.value);
    }
});
if (daytwentythree === "20") {
    box23.classList.add("open"); // or toggle if you prefer
}
ans23.addEventListener("input", () => {
    console.log(ans.value);

    if (ans23.value === "20") {
        box23.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwentythree', ans23.value);
    }
});
if (daytwentyfour === "17") {
    box24.classList.add("open"); // or toggle if you prefer
}
ans24.addEventListener("input", () => {
    console.log(ans.value);

    if (ans24.value === "17") {
        box24.classList.add("open"); // or toggle if you prefer
        localStorage.setItem('daytwentyfour', ans24.value);
    }
}); */

const modal = document.getElementById('canvasModal');
const canvas = document.getElementById('dayCanvas');
const ctx = canvas.getContext('2d');

/*function openCanvas(day) {
    modal.classList.add('open');

    // Load that day's picture and draw it on the canvas
    const img = new Image();
    img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Example: draw something extra on top
        ctx.font = '48px sans-serif';
        ctx.fillStyle = 'white';
        ctx.fillText('Day ' + day, 30, 70);
    };
    img.src = `advent/Day_${day}.jpg`;
}
*/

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

// Runs the game with the board you give it.
// runGame(puzzle)            -> uses the default GRID
// runGame(puzzle, myGrid)    -> uses a different grid shape
function runGame(puzzle, cfg = GRID) {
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
        closeCanvas();               // Close the canvas/modal
        box1.classList.add("open");   // Open door 1
        localStorage.setItem("dayone", "1"); // Save progress
    } 
    else {
        message.textContent =
            result === "wrong" ? "Try again" :
            "Fill in every cell first";
    }
};
    reset();
}


