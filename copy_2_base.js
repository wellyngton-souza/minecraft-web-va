let world = [
  // Y=0: Base de pedra (L invertido clássico Skyblock)
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0]
  ],
  
  // Y=1: Terra (L invertido, com centro para lava)
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,0,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,0,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,0,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0]
  ],
  
  // Y=2: Lava no centro + Tronco da árvore
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,0,0,1,0,0,0,0,0],
    [0,0,0,0,0,1,0,0,1,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  
  // Y=3: Folhas da árvore (5x5 copa)
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,0,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ]
];

let canvas = document.getElementById("ok");
const ctx = canvas.getContext('2d'); // 2D, não WebGL
const blockSize = 64;

let angle_y = 2.1;
let angle_x = 60;

let totalFacesDrawn = 0;

function isVisible(x, y, z) {
  const dx = x + 0.5 - player.x;
  const dy = y + 0.5 - player.y;  // ← CONSIDERA Y!
  const dz = z + 0.5 - player.z;
  return Math.sqrt(dx*dx + dy*dy + dz*dz) < 20;
}

function hasNeighbor(x, y, z, dirX, dirY, dirZ) {
  const nx = x + dirX, ny = y + dirY, nz = z + dirZ;
  return nx >= 0 && ny >= 0 && nz >= 0 && 
         nx < world[ny]?.[nx]?.length && 
         world[ny]?.[nx]?.[nz] === 1;
}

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
  
  // Perspectiva (FOV ~70°)
  const fov = 300;
  const distance = Math.max(0.1, screenZ);
  const scale = fov / distance;
  
  const screenX = camX * scale + canvas.width / 2;
  const screenY = -camY * scale + canvas.height / 2;
  
  return { x: screenX, y: screenY };
}

function drawCube(x, y, z) {
  const points = [
    project3D(x, y, z), project3D(x+1, y, z),      // 0,1 frente inf
    project3D(x, y+1, z), project3D(x+1, y+1, z),  // 2,3 frente sup
    project3D(x, y, z+1), project3D(x+1, y, z+1),  // 4,5 trás inf  
    project3D(x, y+1, z+1), project3D(x+1, y+1, z+1) // 6,7 trás sup
  ];

  // ✅ Culling SIMPLES por posição relativa
  const dx = -(player.x - (x + 0.5));
  const dy = -(player.y - (y + 0.5));
  const dz = -(player.z - (z + 0.5));

  const faces = [
    // {visible, color, stroke, points, neighborCheck}
    {visible: dx > 0, color:'#2ecc71', stroke:'#27ae60', points: [0,4,6,2], neighbor: () => !hasNeighbor(x,y,z, -1,0,0)},
    {visible: dx < 0, color:'#7ed321', stroke:'#5aa619', points: [1,5,7,3], neighbor: () => !hasNeighbor(x,y,z,  1,0,0)},
    {visible: dy > 0, color:'#9b59b6', stroke:'#8e44ad', points: [0,4,5,1], neighbor: () => !hasNeighbor(x,y,z,  0,-1,0)},
    {visible: dy < 0, color:'#95a5a6', stroke:'#7f8c8d', points: [2,3,7,6], neighbor: () => !hasNeighbor(x,y,z,  0, 1,0)},
    {visible: dz > 0, color:'#4a90e2', stroke:'#2e5c99', points: [0,1,3,2], neighbor: () => !hasNeighbor(x,y,z,  0,0,-1)},
    {visible: dz < 0, color:'#f5a623', stroke:'#d98a1a', points: [4,5,7,6], neighbor: () => !hasNeighbor(x,y,z,  0,0, 1)}
  ];

  faces.forEach(face => {
    if (!face.visible || !face.neighbor()) return;  // ✅ Culling + vizinho!

    totalFacesDrawn++;

    ctx.fillStyle = face.color;
    ctx.strokeStyle = face.stroke;
    
    ctx.beginPath();
    ctx.moveTo(points[face.points[0]].x, points[face.points[0]].y);
    ctx.lineTo(points[face.points[1]].x, points[face.points[1]].y);
    ctx.lineTo(points[face.points[2]].x, points[face.points[2]].y);
    ctx.lineTo(points[face.points[3]].x, points[face.points[3]].y);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

function renderWorld() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Ordena por distância à câmera
  const visibleCubes = [];
  for (let y = 0; y < world.length; y++) {
    for (let x = 0; x < world[y].length; x++) {
      for (let z = 0; z < world[y][x].length; z++) {
        if (world[y][x][z] && isVisible(x, y, z)) {
          const dist = Math.hypot(x-player.x, z-player.z);
          visibleCubes.push({x,y,z, dist});
        }
      }
    }
  }

  totalFacesDrawn = 0;
  
  // Desenha longe → perto
  visibleCubes.sort((a,b) => b.dist - a.dist);
  visibleCubes.forEach(({x,y,z}) => drawCube(x,y,z));

  console.log(`📊 FRAME: ${totalFacesDrawn} faces desenhadas`);
}

// PLAYER - posição no mundo
let player = {
  x: 1.5,  // centro do bloco (1,1,1)
  y: 1.8,  // altura dos olhos
  z: -23.5,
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
