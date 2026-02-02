let world = [
  [
    [1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1],
  ],
  [
    [1,1,1],
    [1,0,0],
    [1,0,0]
  ],
  [
    [1,1,1],
    [1,0,0],
    [1,0,0]
  ]
];

let canvas = document.getElementById("ok");
const ctx = canvas.getContext('2d'); // 2D, não WebGL
const blockSize = 50;

let angle_y = 2.1;
let angle_x = 60;

function project3D(worldX, worldY, worldZ) {
  // Transforma posição do mundo para coordenadas da câmera
  const dx = worldX - player.x;
  const dy = worldY - player.y;
  const dz = worldZ - player.z;
  
  // Rotação da câmera (yaw/pitch do player)
  const cosYaw = Math.cos(player.yaw);
  const sinYaw = Math.sin(player.yaw);
  const cosPitch = Math.cos(player.pitch);
  const sinPitch = Math.sin(player.pitch);
  
  // Rotação YAW (horizontal)
  let camX = dx * cosYaw + dz * sinYaw;
  let camZ = -dx * sinYaw + dz * cosYaw;
  
  // Rotação PITCH (vertical)
  const camY = dy * cosPitch - camZ * sinPitch;
  const screenZ = dy * sinPitch + camZ * cosPitch;
  
  // Perspectiva Minecraft (FOV ~70°)
  const fov = 300;
  const distance = Math.max(0.1, screenZ);
  const scale = fov / distance;
  
  const screenX = camX * scale + canvas.width / 2;
  const screenY = -camY * scale + canvas.height / 2;
  
  return { x: screenX, y: screenY };
}

function drawCube(x, y, z) {
  // 8 pontos do cubo
  const points = [
    project3D(x, y, z), project3D(x+1, y, z),
    project3D(x, y+1, z), project3D(x+1, y+1, z),
    project3D(x, y, z+1), project3D(x+1, y, z+1),
    project3D(x, y+1, z+1), project3D(x+1, y+1, z+1)
  ];

  // 4. FACE LATERAL ESQUERDA (X=0) - VERDE ESCURO
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  ctx.lineTo(points[4].x, points[4].y);
  ctx.lineTo(points[6].x, points[6].y);
  ctx.lineTo(points[2].x, points[2].y);
  ctx.closePath();
  ctx.fillStyle = '#2ecc71';
  ctx.fill();
  ctx.strokeStyle = '#27ae60';
  ctx.stroke();

  // 5. FACE INFERIOR (Y=0) - ROXO
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  ctx.lineTo(points[1].x, points[1].y);
  ctx.lineTo(points[5].x, points[5].y);
  ctx.lineTo(points[4].x, points[4].y);
  ctx.closePath();
  ctx.fillStyle = '#9b59b6';
  ctx.fill();
  ctx.strokeStyle = '#8e44ad';
  ctx.stroke();

  // 3. FACE SUPERIOR (Z+1) - AMARELO
  ctx.beginPath();
  ctx.moveTo(points[4].x, points[4].y);
  ctx.lineTo(points[5].x, points[5].y);
  ctx.lineTo(points[7].x, points[7].y);
  ctx.lineTo(points[6].x, points[6].y);
  ctx.closePath();
  ctx.fillStyle = '#f5a623';
  ctx.fill();
  ctx.strokeStyle = '#d98a1a';
  ctx.stroke();

  // 6. FACE TRASEIRA (Z+1 completa) - CINZA
  ctx.beginPath();
  ctx.moveTo(points[2].x, points[2].y);
  ctx.lineTo(points[3].x, points[3].y);
  ctx.lineTo(points[7].x, points[7].y);
  ctx.lineTo(points[6].x, points[6].y);
  ctx.closePath();
  ctx.fillStyle = '#95a5a6';
  ctx.fill();
  ctx.strokeStyle = '#7f8c8d';
  ctx.stroke();

  // 2. FACE LATERAL DIREITA (X=1) - VERDE
  ctx.beginPath();
  ctx.moveTo(points[1].x, points[1].y);
  ctx.lineTo(points[5].x, points[5].y);
  ctx.lineTo(points[7].x, points[7].y);
  ctx.lineTo(points[3].x, points[3].y);
  ctx.closePath();
  ctx.fillStyle = '#7ed321';
  ctx.fill();
  ctx.strokeStyle = '#5aa619';
  ctx.stroke();

  // 1. FACE FRONTAL (Z=0) - AZUL
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  ctx.lineTo(points[1].x, points[1].y);
  ctx.lineTo(points[3].x, points[3].y);
  ctx.lineTo(points[2].x, points[2].y);
  ctx.closePath();
  ctx.fillStyle = '#4a90e2';
  ctx.fill();
  ctx.strokeStyle = '#2e5c99';
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function renderWorld() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  const worldHeight = world.length;
  const worldWidth = world[0].length;
  const worldDepth = world[0][0].length;
  
  // Desenha de trás p/ frente, baixo p/ cima
  for (let y = 0; y < worldHeight; y++) {
    const layer = world[y];
    if (!layer) continue;

    for (let z = worldDepth - 1; z >= 0; z--) {
      for (let x = 0; x < worldWidth; x++) {
        if (world[y] && world[y][x] && world[y][x][z] === 1) {
          drawCube(x, y, z);
        }
      }
    }
  }
}

// PLAYER - posição no mundo
let player = {
  x: 1.5,  // centro do bloco (1,1,1)
  y: 1.8,  // altura dos olhos
  z: .5,
  yaw: 0,   // rotação horizontal (A/D)
  pitch: 0  // rotação vertical (W/S)
};

// Controles
const keys = { w: false, s: false, a: false, d: false, arrowLeft: false, arrowRight: false };

document.addEventListener("keydown", function(event) {
  if (event.key === "w") keys.w = true;
  if (event.key === "s") keys.s = true;
  if (event.key === "a") keys.a = true;
  if (event.key === "d") keys.d = true;
  if (event.key === "ArrowLeft") keys.arrowLeft = true;
  if (event.key === "ArrowRight") keys.arrowRight = true;
});

document.addEventListener("keyup", function(event) {
  if (event.key === "w") keys.w = false;
  if (event.key === "s") keys.s = false;
  if (event.key === "a") keys.a = false;
  if (event.key === "d") keys.d = false;
  if (event.key === "ArrowLeft") keys.arrowLeft = false;
  if (event.key === "ArrowRight") keys.arrowRight = false;
});

function gameLoop() {
  // Movimento do player
  const speed = 0.1;
  const cosYaw = Math.cos(player.yaw);
  const sinYaw = Math.sin(player.yaw);
  
  // W/S = frente/trás na direção da câmera
  if (keys.w) {
    player.x -= sinYaw * speed;  // Perpendicular à direção
    player.z += cosYaw * speed;
  }
  if (keys.s) {
    player.x += sinYaw * speed;
    player.z -= cosYaw * speed;
  }
  
  // A/D = movimento LATERAL (strafe)
  if (keys.a) {
    player.x -= cosYaw * speed;
    player.z -= sinYaw * speed;
  }
  if (keys.d) {
    player.x += cosYaw * speed;
    player.z += sinYaw * speed;
  }

  //camera
  if (keys.arrowLeft) player.yaw += 0.05;
  if (keys.arrowRight) player.yaw -= 0.05;
  
  //player.pitch = Math.max(-Math.PI/2, Math.min(Math.PI/2, player.pitch));
  
  renderWorld();
  requestAnimationFrame(gameLoop);
}

// Inicia o jogo
canvas.width = 800;
canvas.height = 600;
gameLoop();
