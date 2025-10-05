window.addEventListener('DOMContentLoaded', function() { //Hadxi 3tih ti9ar matbdel tahaja 

let player1 = document.getElementById("player1");
let player2 = document.getElementById("player2");
let target = document.getElementById("player3"); 


player1.innerHTML = '<div class="name1"> Abdeladim</div>';
player2.innerHTML = '<div class="name2"> Hatim</div>';
target.innerHTML = '<div class="name3"> Sofiane </div>';

let pos1 = {x : 1400, y : 120};
let pos2 = {x : 70, y : 120};
let speed = 3;
let gameActive = true;

let keys = {};

document.addEventListener("keydown", function(e){
    keys[e.key] = true;
});

document.addEventListener("keyup", function(e){
    keys[e.key] = false;
});


function checkCollision(x, y, playerWidth = 40, playerHeight = 40) {
    let walls = document.querySelectorAll('[class^="wall"]');
    
    for(let wall of walls) {
        let rect = wall.getBoundingClientRect();
        let mazeRect = document.querySelector('.maze').getBoundingClientRect();
        
        let wallX = rect.left - mazeRect.left;
        let wallY = rect.top - mazeRect.top;
        let wallW = rect.width;
        let wallH = rect.height;
        
        
        if(x < wallX + wallW &&
           x + playerWidth > wallX &&
           y < wallY + wallH &&
           y + playerHeight > wallY) {
            return true; 
        }
    }
    return false; 
}

function checkWin(x, y, playerWidth = 40, playerHeight = 40) {
    if(!target) return false;
    
    let rect = target.getBoundingClientRect();
    let mazeRect = document.querySelector('.maze').getBoundingClientRect();
    
    let targetX = rect.left - mazeRect.left;
    let targetY = rect.top - mazeRect.top;
    let targetW = rect.width;
    let targetH = rect.height;
    
   
    if(x < targetX + targetW &&
       x + playerWidth > targetX &&
       y < targetY + targetH &&
       y + playerHeight > targetY) {
        return true;
    }
    return false;
}

function displayWinner(playerName, emoji) {
    gameActive = false;
    
  
    let winnerText = document.querySelector('.maze h1');
    if(winnerText) {
        winnerText.textContent = emoji + ' ' + playerName + ' WINS! 🏆';
        winnerText.style.fontSize = '60px';
        winnerText.style.color = 'gold';
        winnerText.style.textShadow = '3px 3px 10px black';
        winnerText.style.animation = 'pulse 0.5s infinite';
    }
    
    
    let overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    overlay.style.display = 'flex';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '1000';
    
    let message = document.createElement('div');
    message.style.fontSize = '60px';
    message.style.color = 'white';
    message.style.textAlign = 'center';
    message.style.fontWeight = 'bold';
    message.innerHTML = `${emoji} ${playerName} WINS! 🏆<br><br><span style="font-size: 30px;">Press R to Restart</span>`;
    
    overlay.appendChild(message);
    document.body.appendChild(overlay);
    
    document.addEventListener('keydown', function restartHandler(e) {
        if(e.key === 'r' || e.key === 'R') {
            document.body.removeChild(overlay);
            pos1 = {x : 1400, y : 120};
            pos2 = {x : 70, y : 120};
            gameActive = true;
            if(winnerText) {
                winnerText.textContent = 'winner';
                winnerText.style.fontSize = '';
                winnerText.style.color = '';
            }
            document.removeEventListener('keydown', restartHandler);
        }
    });
}

function gameLoop() {
    if(!gameActive) {
        requestAnimationFrame(gameLoop);
        return;
    }
    
    let oldPos1 = {...pos1};
    let oldPos2 = {...pos2};
    
    // player 2 (Hatim)
    if(keys["w"]) pos2.y -= speed;
    if(keys["s"]) pos2.y += speed;
    if(keys["a"]) pos2.x -= speed;
    if(keys["d"]) pos2.x += speed;

    // player 1 (Abdeladim)
    if(keys["ArrowUp"]) pos1.y -= speed;
    if(keys["ArrowDown"]) pos1.y += speed;
    if(keys["ArrowLeft"]) pos1.x -= speed;
    if(keys["ArrowRight"]) pos1.x += speed;

    
    if(checkCollision(pos1.x, pos1.y)) {
        pos1 = oldPos1;
    }
    
    if(checkCollision(pos2.x, pos2.y)) {
        pos2 = oldPos2;
    }

    // Check win 
    if(checkWin(pos1.x, pos1.y)) {
        displayWinner("Abdeladim", "🔵");
    }
    
    if(checkWin(pos2.x, pos2.y)) {
        displayWinner("Hatim", "🔴");
    }

   
    player1.style.left = pos1.x + "px";
    player1.style.top = pos1.y + "px";
    
    player2.style.left = pos2.x + "px";
    player2.style.top = pos2.y + "px";

    requestAnimationFrame(gameLoop);
}

gameLoop();

});