const container = document.querySelector("#container");
const gridBtn = document.querySelector("#grid-btn");
const eraserBtn = document.querySelector("#eraser-btn");
const clearBtn = document.querySelector("#clear-btn");

const gridModal = document.querySelector("#grid-modal");
const gridForm = document.querySelector("#grid-form");
const sizeInput = document.querySelector("#size-input");
const cancelBtn = document.querySelector("#cancel-btn");
const errorMsg = document.querySelector("#error-msg");

const CONTAINER_SIZE = 600;
let isErasing = false;
let currentSize = 16;

function createGrid(squaresPerSide) {
     container.innerHTML = "";
     currentSize = squaresPerSide;
     const squareSize = 100 / squaresPerSide;
     const totalSquares = squaresPerSide * squaresPerSide;

     for (let i = 0; i < totalSquares; i++) {
          const square = document.createElement("div");
          square.classList.add("grid-square");
          square.style.width = `${squareSize}%`;
          square.style.height = `${squareSize}%`;

          square.addEventListener("mouseover", () => {
               square.style.backgroundColor = isErasing ? "#ffffff" : "#1a1a1a";
          });

          container.appendChild(square);
     }
}

// Toggle Eraser
eraserBtn.addEventListener("click", () => {
     isErasing = !isErasing;
     eraserBtn.textContent = isErasing ? "Eraser: On" : "Eraser: Off";
     eraserBtn.classList.toggle("active", isErasing);
});

// Clear entire board
clearBtn.addEventListener("click", () => {
     const squares = document.querySelectorAll(".grid-square");
     squares.forEach((square) => {
          square.style.backgroundColor = "#ffffff";
     });
});

// Open Custom Modal
gridBtn.addEventListener("click", () => {
     sizeInput.value = currentSize;
     errorMsg.textContent = "";
     gridModal.showModal();
});

// Close Custom Modal
cancelBtn.addEventListener("click", () => {
     gridModal.close();
});

// Handle Modal Form Submission
gridForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const newSize = parseInt(sizeInput.value);

     if (newSize && newSize > 0 && newSize <= 100) {
          createGrid(newSize);
          gridModal.close();
     } else {
          errorMsg.textContent = "Please enter a number between 1 and 100.";
     }
});

createGrid(16);
