const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 500;
canvas.height = 400;

let score = 0;
let level = 1;
let lives = 3; // عدد المحاولات
let ghost = { x: 50, y: 300, width: 40, height: 40, speed: 5 };
let candies = [];
let obstacles = [];
let keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// رسم الشبح Boo
function drawGhost() {
    ctx.beginPath();
    ctx.fillStyle = "#ffffff";
    ctx.arc(ghost.x + 20, ghost.y + 20, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillRect(ghost.x, ghost.y + 20, ghost.width, 20);

    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(ghost.x + 12, ghost.y + 15, 4, 0, Math.PI * 2);
    ctx.arc(ghost.x + 28, ghost.y + 15, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ghost.x + 20, ghost.y + 25, 6, 0, Math.PI);
    ctx.stroke();
}

// رسم الحلوى
function drawCandy(candy) {
    ctx.fillStyle = "#ff4081";
    ctx.beginPath();
    ctx.arc(candy.x, candy.y, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#8d6e63";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(candy.x, candy.y);
    ctx.lineTo(candy.x, candy.y + 20);
    ctx.stroke();
}

// رسم العوائق
function drawObstacle(obs) {
    ctx.fillStyle = "#8e24aa";
    ctx.fillRect(obs.x, obs.y, obs.size, obs.size);
}

// إنشاء حلوى جديدة
function spawnCandy() {
    let candy = {
        x: Math.random() * (canvas.width - 20) + 10,
        y: Math.random() * (canvas.height - 60) + 10
    };
    candies.push(candy);
}

// إنشاء عائق جديد
function spawnObstacle() {
    let obs = {
        x: canvas.width,
        y: Math.random() * (canvas.height - 40),
        size: 30,
        speed: 2 + level * 0.5
    };
    obstacles.push(obs);
}

// تحديث اللعبة
function update() {
    if (keys["ArrowUp"] && ghost.y > 0) ghost.y -= ghost.speed;
    if (keys["ArrowDown"] && ghost.y < canvas.height - ghost.height) ghost.y += ghost.speed;
    if (keys["ArrowLeft"] && ghost.x > 0) ghost.x -= ghost.speed;
    if (keys["ArrowRight"] && ghost.x < canvas.width - ghost.width) ghost.x += ghost.speed;

    // التحقق من التقاط الحلوى
    candies.forEach((candy, index) => {
        if (Math.abs(ghost.x + 20 - candy.x) < 20 && Math.abs(ghost.y + 20 - candy.y) < 20) {
            candies.splice(index, 1);
            score++;
            document.getElementById("score").innerText = score;

            if (score % 5 === 0) {
                level++;
                document.getElementById("level").innerText = level;
            }
        }
    });

    // تحريك العوائق
    obstacles.forEach((obs, index) => {
        obs.x -= obs.speed;

        // التحقق من التصادم مع الشبح
        if (
            ghost.x < obs.x + obs.size &&
            ghost.x + ghost.width > obs.x &&
            ghost.y < obs.y + obs.size &&
            ghost.y + ghost.height > obs.y
        ) {
            obstacles.splice(index, 1);
            lives--;
            document.getElementById("game-messages").innerText = "💥 اصطدمت بعائق!";
            if (lives <= 0) {
                document.getElementById("game-messages").innerText = "😢 انتهت اللعبة!";
                cancelAnimationFrame(gameLoop);
            }
        }

        // حذف العائق إذا خرج
        if (obs.x + obs.size < 0) {
            obstacles.splice(index, 1);
        }
    });
}

// رسم العناصر
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawGhost();
    candies.forEach(drawCandy);
    obstacles.forEach(drawObstacle);

    ctx.fillStyle = "#000";
    ctx.font = "16px Arial";
    ctx.fillText("❤️ المحاولات: " + lives, 10, 20);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// تشغيل اللعبة
setInterval(spawnCandy, 2500);
setInterval(spawnObstacle, 3000);
gameLoop();
