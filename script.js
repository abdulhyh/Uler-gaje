const canvas = document.getElementById("snakeCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const box = 20; // Ukuran satu kotak grid
canvas.width = 300;
canvas.height = 300;

let snake = [{ x: 140, y: 140 }]; // Ular mulai dari tengah
let food = { x: 40, y: 40 };
let d = "RIGHT"; // Arah awal
let score = 0;

// Fungsi ganti arah (dipanggil dari tombol HTML)
function changeDir(dir) {
    if (dir == "LEFT" && d != "RIGHT") d = "LEFT";
    else if (dir == "UP" && d != "DOWN") d = "UP";
    else if (dir == "RIGHT" && d != "LEFT") d = "RIGHT";
    else if (dir == "DOWN" && d != "UP") d = "DOWN";
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar Ular
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "#00ff00" : "#81c784"; // Kepala lebih terang
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Gambar Makanan
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Posisi Kepala Lama
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Gerakkan Kepala sesuai arah
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;

    // Jika ular makan apel
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        scoreEl.innerText = score;
        food = {
            x: Math.floor(Math.random() * (canvas.width/box)) * box,
            y: Math.floor(Math.random() * (canvas.height/box)) * box
        };
    } else {
        snake.pop(); // Hapus ekor jika tidak makan
    }

    let newHead = { x: snakeX, y: snakeY };

    // Game Over (Nabrak tembok atau diri sendiri)
    if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(game);
        alert("Game Over! Skor kamu: " + score);
        location.reload();
    }

    snake.unshift(newHead); // Tambah kepala baru ke array
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) return true;
    }
    return false;
}

// Jalankan game setiap 150 milidetik
let game = setInterval(draw, 150);
