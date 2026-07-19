const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let mapSize = 0;
let movesLeft = 0;
let playerPosition = 0;
let treasurePosition = 0;
let history = [];
function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

function getValidNumber(prompt, min, max) {
  return new Promise((resolve) => {
    ask(prompt).then((answer) => {
      const num = Number(answer);
      if (!isNaN(num) && Number.isInteger(num) && num >= min && num <= max) {
        resolve(num);
      } else {
        console.log(`Invalid input. Please enter a number between ${min} and ${max}.`);
        getValidNumber(prompt, min, max).then(resolve);
      }
    });
  });}

function startGame() {
  return new Promise((resolve) => {
    getValidNumber("Map size: ", 2, 100).then((size) => {
      mapSize = size;
      
      getValidNumber("Allowed moves: ", 1, 100).then((moves) => {
        movesLeft = moves;
        
        getValidNumber("Starting position: ", 0, mapSize - 1).then((position) => {
          playerPosition = position;
          do {
            treasurePosition = Math.floor(Math.random() * mapSize);
          } while (treasurePosition === playerPosition);

         console.log("\nGame started!");
          console.log(`Map size: ${mapSize}`);
  console.log(`Moves allowed: ${movesLeft}`);
        console.log(`Player starts at: ${playerPosition}`);
      console.log(`Treasure is hidden at: ${treasurePosition} (hidden from player)\n`);
          
          resolve();
   });
     });
    });
    });
}
function move(direction) {
  if (direction !== "left" && direction !== "right") {
    console.log(`Invalid move: "${direction}". Use "left" or "right".`);
    return "continue";
  }

  const previousPosition = playerPosition;
  if (direction === "left") {
    playerPosition--;
  } else if (direction === "right") {
    playerPosition++;
  }

  if (playerPosition < 0 || playerPosition >= mapSize) {
    console.log(`You moved ${direction} and went out of bounds! You lose!`);
    history.push({
      move: direction,
      from: previousPosition,
      to: playerPosition,
      result: "out of bounds"
    });
    movesLeft--;
    return "lost";
  }
  movesLeft--;
  history.push({
    move: direction,
    from: previousPosition,
    to: playerPosition,
    result: "valid"
  });

  console.log(`Moved ${direction}: position ${previousPosition} → ${playerPosition}`);
  console.log(`Moves left: ${movesLeft}`);


  if (playerPosition === treasurePosition) {
    console.log(" You found the treasure! You win!");
    return "won";
  }

  if (movesLeft === 0) {
    console.log("Game Over! No moves left.");
    return "lost";
  }

  return "continue";
}

function playGame(movesList) {
  let gameStatus = "continue";

  for (let i = 0; i < movesList.length && gameStatus === "continue"; i++) {
    const direction = movesList[i];
    console.log(`\n--- Move ${i + 1}: ${direction} ---`);
    gameStatus = move(direction);
  }

  console.log("\n========== GAME OVER ==========");
  
  if (gameStatus === "won") {
    console.log("Result: YOU WON! ");
  } else {
    console.log("Result: YOU LOST! ");
    console.log(`Treasure was at position: ${treasurePosition}`);
  }

  console.log("\nMove History:");
  console.log("-------------------");
  history.forEach((entry, index) => {
    console.log(`Move ${index + 1}: ${entry.move} (from ${entry.from} to ${entry.to}) - ${entry.result}`);
  });
  console.log("-------------------");
  console.log(`Total moves made: ${history.length}`);
}

async function main() {
  await startGame();

  const movesInput = await ask("\nEnter moves (comma-separated, e.g., right,left,right): ");
  const movesList = movesInput.split(",").map(m => m.trim().toLowerCase());

  await playGame(movesList);

  rl.close();
}

if (process.argv.length > 2) {
  (async () => {
    mapSize = parseInt(process.argv[2]);
    movesLeft = parseInt(process.argv[3]);
    playerPosition = parseInt(process.argv[4]);
    

    do {
      treasurePosition = Math.floor(Math.random() * mapSize);
    } while (treasurePosition === playerPosition);

    console.log("\nGame started!");
    console.log(`Map size: ${mapSize}`);
    console.log(`Moves allowed: ${movesLeft}`);
    console.log(`Player starts at: ${playerPosition}`);
    console.log(`Treasure is hidden at: ${treasurePosition} (hidden from player)\n`);

    const movesList = process.argv[5].split(",").map(m => m.trim().toLowerCase());
    await playGame(movesList);
    rl.close();
  })();
} else {
  main();
}