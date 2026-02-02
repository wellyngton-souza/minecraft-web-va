
const canvas = document.getElementById('ok');
const player = { x: 4, y: 2.8, z: 4, yaw: 0, pitch: 0, vx: 0, vz: 0 };
const WORLD_SIZE = 16;

let world = [
[
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
],
[
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,0,0,1,1,1,1],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
],
[
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,0,0,1,1,1,1],
],
[
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1],
],
[
    [1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1],
    [0,0,0,0,1,1,0,0,0,0],
],
[
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1],
],
];

/* Geração de mundo
const SEED = 66;

function random(seed) {
    let x = Math.sin(seed++) * 10000;
    return x - Math.floor(x); // 0.0 a 1.0
}

let world = [
    // Y=12-14: SUPERFÍCIE COM MONTANHAS
    ...Array(8).fill().map((_, layer) => 
        Array.from({length: 32}, (_, z) => 
            Array.from({length: 32}, (_, x) => {
                const y = 7 + layer;
                
                // Montanha central LARGA (raio 12!)
                const dist = Math.sqrt((x-16)**2 + (z-16)**2);
                const height = 14 - dist * 0.4;  // ← 0.4 = bem larga!
                
                // Adiciona picos aleatórios largos
                const noise = random(SEED + x/2 + z/2) * 3;
                return y <= Math.max(10, height + noise) ? 1 : 0;
            })
        )
    ),
];
*/

// === MATRIZES ===
function mat4_perspective(fov, aspect, near, far) {
    const f = 1.0 / Math.tan(fov / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
        f/aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) * nf, -1,
        0, 0, (2 * far * near) * nf, 0
    ]);
}

function mat4_lookAt(eyeX, eyeY, eyeZ, targetX, targetY, targetZ) {
    const zAxis = [eyeX - targetX, eyeY - targetY, eyeZ - targetZ];
    const lenZ = Math.hypot(...zAxis);
    if (lenZ === 0) return new Float32Array(16).fill(0);
    zAxis[0] /= lenZ; zAxis[1] /= lenZ; zAxis[2] /= lenZ;
    
    const up = [0, -1, 0];
    const xAxis = [
        zAxis[1] * up[2] - zAxis[2] * up[1],
        zAxis[2] * up[0] - zAxis[0] * up[2],
        zAxis[0] * up[1] - zAxis[1] * up[0]
    ];
    const lenX = Math.hypot(...xAxis);
    if (lenX === 0) return new Float32Array(16).fill(0);
    xAxis[0] /= lenX; xAxis[1] /= lenX; xAxis[2] /= lenX;
    
    const yAxis = [
        zAxis[1] * xAxis[2] - zAxis[2] * xAxis[1],
        zAxis[2] * xAxis[0] - zAxis[0] * xAxis[2],
        zAxis[0] * xAxis[1] - zAxis[1] * xAxis[0]
    ];
    
    return new Float32Array([
        xAxis[0], yAxis[0], zAxis[0], 0,
        xAxis[1], yAxis[1], zAxis[1], 0,
        xAxis[2], yAxis[2], zAxis[2], 0,
        -(xAxis[0]*eyeX + xAxis[1]*eyeY + xAxis[2]*eyeZ),
        -(yAxis[0]*eyeX + yAxis[1]*eyeY + yAxis[2]*eyeZ),
        -(zAxis[0]*eyeX + zAxis[1]*eyeY + zAxis[2]*eyeZ), 1
    ]);
}

function mat4_multiply(a, b, dst) {
    const a00 = a[0], a01 = a[4], a02 = a[8],  a03 = a[12];
    const a10 = a[1], a11 = a[5], a12 = a[9],  a13 = a[13];
    const a20 = a[2], a21 = a[6], a22 = a[10], a23 = a[14];
    const a30 = a[3], a31 = a[7], a32 = a[11], a33 = a[15];
    
    let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
    dst[0] = b0*a00 + b1*a01 + b2*a02 + b3*a03;
    dst[1] = b0*a10 + b1*a11 + b2*a12 + b3*a13;
    dst[2] = b0*a20 + b1*a21 + b2*a22 + b3*a23;
    dst[3] = b0*a30 + b1*a31 + b2*a32 + b3*a33;
    
    b0 = b[4]; b1 = b[5]; b2 = b[6]; b3 = b[7];
    dst[4] = b0*a00 + b1*a01 + b2*a02 + b3*a03;
    dst[5] = b0*a10 + b1*a11 + b2*a12 + b3*a13;
    dst[6] = b0*a20 + b1*a21 + b2*a22 + b3*a23;
    dst[7] = b0*a30 + b1*a31 + b2*a32 + b3*a33;
    
    b0 = b[8]; b1 = b[9]; b2 = b[10]; b3 = b[11];
    dst[8] = b0*a00 + b1*a01 + b2*a02 + b3*a03;
    dst[9] = b0*a10 + b1*a11 + b2*a12 + b3*a13;
    dst[10] = b0*a20 + b1*a21 + b2*a22 + b3*a23;
    dst[11] = b0*a30 + b1*a31 + b2*a32 + b3*a33;
    
    b0 = b[12]; b1 = b[13]; b2 = b[14]; b3 = b[15];
    dst[12] = b0*a00 + b1*a01 + b2*a02 + b3*a03;
    dst[13] = b0*a10 + b1*a11 + b2*a12 + b3*a13;
    dst[14] = b0*a20 + b1*a21 + b2*a22 + b3*a23;
    dst[15] = b0*a30 + b1*a31 + b2*a32 + b3*a33;
    return dst;
}

// === WEBGPU ===
let device, context, pipeline, uniformBuffer, bindGroup, vertexBuffer, depthTexture;
let numVertices = 0;

async function initWebGPU() {
    if (!navigator.gpu) return alert("WebGPU não suportado!");

    const adapter = await navigator.gpu.requestAdapter();
    device = await adapter.requestDevice();
    context = canvas.getContext("webgpu");
    const format = navigator.gpu.getPreferredCanvasFormat();

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    context.configure({ device, format });

    uniformBuffer = device.createBuffer({
        size: 64,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });

    // ✅ SHADER CORRIGIDO COM CORES POR VÉRTICE
    const shaderCode = `
        @group(0) @binding(0) var<uniform> mvp: mat4x4<f32>;

        struct VertexOutput {
            @builtin(position) clip_position: vec4<f32>,
            @location(0) color: vec3<f32>,
        };

        @vertex fn vs_main(
            @location(0) position: vec3<f32>,
            @location(1) color: vec3<f32>
        ) -> VertexOutput {
            var out: VertexOutput;
            out.clip_position = mvp * vec4f(position, 1.0);
            out.color = color;
            return out;
        }

        @fragment fn fs_main(in: VertexOutput) -> @location(0) vec4f {
            return vec4f(in.color, 1.0);
        }
    `;

    const shaderModule = device.createShaderModule({ code: shaderCode });
    const bindGroupLayout = device.createBindGroupLayout({
        entries: [{ binding: 0, visibility: GPUShaderStage.VERTEX, buffer: { type: "uniform" } }]
    });

    // ✅ PIPELINE CORRIGIDO - arrayStride: 24
    pipeline = device.createRenderPipeline({
        layout: device.createPipelineLayout({ bindGroupLayouts: [bindGroupLayout] }),
        vertex: {
            module: shaderModule,
            entryPoint: "vs_main",
            buffers: [{
                arrayStride: 24,  // 6 floats * 4 bytes = XYZ + RGB
                attributes: [
                    { shaderLocation: 0, offset: 0, format: "float32x3" },   // posição
                    { shaderLocation: 1, offset: 12, format: "float32x3" }   // cor
                ]
            }]
        },
        fragment: {
            module: shaderModule,
            entryPoint: "fs_main",
            targets: [{ format }]
        },
        // 🔥 BACKFACE CULLING ATIVADO
        primitive: { 
            topology: "triangle-list",
            cullMode: "back",  // ← OCULTA FACES DE COSTAS!
            frontFace: "ccw"   // ← Sentido anti-horário = frente
        },
        depthStencil: {
            format: "depth24plus",
            depthWriteEnabled: true,
            depthCompare: "less"
        }
    });

    bindGroup = device.createBindGroup({
        layout: bindGroupLayout,
        entries: [{ binding: 0, resource: { buffer: uniformBuffer } }]
    });

    generateWorld();
    createDepthTexture();
    setupControls();
    requestAnimationFrame(gameLoop);
}

// ✅ GERAÇÃO DE VÉRTICES CORRIGIDA
function generateWorld() {
    const vertices = [];
    
    for (let y = 0; y < world.length; y++) {
        const layerY = world[y];
        if (!layerY) continue;
        
        for (let z = 0; z < layerY.length; z++) {
            const rowZ = layerY[z];
            if (!rowZ) continue;
            
            for (let x = 0; x < rowZ.length; x++) {
                if (rowZ[x] === 0) continue;
                
                const bx = x - 2;  // centralizar
                const by = y;
                const bz = z;
                
               // ✅ GERA APENAS FACES EXTERNAS (sem vizinhos)
                const faces = [
                    {name: 'top', color: [1,0,0]},
                    {name: 'bottom', color: [0,0,1]}, 
                    {name: 'front', color: [0,1,0]},
                    {name: 'back', color: [0.8,0,0.8]},
                    {name: 'right', color: [1,1,0]},
                    {name: 'left', color: [0,1,1]}
                ];
                
                for (const face of faces) {
                    // Gera face (seu código atual)
                    if (face.name === 'top') {
                        vertices.push(bx, by+1, bz+1, ...face.color, bx+1, by+1, bz+1, ...face.color, bx+1, by+1, bz, ...face.color);
                        vertices.push(bx, by+1, bz+1, ...face.color, bx+1, by+1, bz, ...face.color, bx, by+1, bz, ...face.color);
                    }
                    else if (face.name === 'bottom') {
                        vertices.push(bx+1, by,   bz+1, ...face.color, bx,   by,   bz+1, ...face.color, bx,   by,   bz,   ...face.color);
                        vertices.push(bx+1, by,   bz+1, ...face.color, bx,   by,   bz,   ...face.color, bx+1, by,   bz,   ...face.color);
                    }
                    else if (face.name === 'front') {
                        vertices.push(bx,   by,   bz+1, ...face.color, bx+1, by,   bz+1, ...face.color, bx+1, by+1, bz+1, ...face.color);
                        vertices.push(bx,   by,   bz+1, ...face.color, bx+1, by+1, bz+1, ...face.color, bx,   by+1, bz+1, ...face.color);
                    }
                    else if (face.name === 'back') {
                        vertices.push(bx+1, by,   bz,   ...face.color, bx,   by,   bz,   ...face.color, bx,   by+1, bz,   ...face.color);
                        vertices.push(bx+1, by,   bz,   ...face.color, bx,   by+1, bz,   ...face.color, bx+1, by+1, bz,   ...face.color);
                    }
                    else if (face.name === 'right') {
                        vertices.push(bx, by,   bz+1, ...face.color, bx, by+1, bz+1, ...face.color, bx, by+1, bz,   ...face.color);
                        vertices.push(bx, by,   bz+1, ...face.color, bx, by+1, bz,   ...face.color, bx, by,   bz,   ...face.color);
                    }
                    else if (face.name === 'left') {
                        vertices.push(bx+1,   by+1, bz+1, ...face.color, bx+1,   by,   bz+1, ...face.color, bx+1,   by,   bz,   ...face.color);
                        vertices.push(bx+1,   by+1, bz+1, ...face.color, bx+1,   by,   bz,   ...face.color, bx+1,   by+1, bz,   ...face.color);
                    }
                }
            }
        }
    }
    
    numVertices = vertices.length / 6; // 6 floats por vértice (XYZ+RGB)
    console.log(`✅ ${Math.round(numVertices/36)} blocos | ${numVertices} vértices`);
    
    vertexBuffer = device.createBuffer({
        size: vertices.length * 4,
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    });
    device.queue.writeBuffer(vertexBuffer, 0, new Float32Array(vertices));
}

function createDepthTexture() {
    depthTexture = device.createTexture({
        size: [canvas.width, canvas.height],
        format: "depth24plus", 
        usage: GPUTextureUsage.RENDER_ATTACHMENT
    });
}

let lastTime = 0;
function gameLoop(time) {
    const dt = Math.min(0.05, (time - lastTime) / 1000);
    lastTime = time;
    
    updatePlayer(dt);
    render();
    requestAnimationFrame(gameLoop);
}

function render() {
    const projMat = mat4_perspective(Math.PI / 3, canvas.width / canvas.height, 0.1, 100);
    const targetX = player.x + Math.sin(player.yaw) * Math.cos(player.pitch);
    const targetY = player.y + Math.sin(player.pitch);
    const targetZ = player.z + Math.cos(player.yaw) * Math.cos(player.pitch);
    const viewMat = mat4_lookAt(player.x, player.y, player.z, targetX, targetY, targetZ);
    const mvpMat = new Float32Array(16);
    mat4_multiply(projMat, viewMat, mvpMat);
    device.queue.writeBuffer(uniformBuffer, 0, mvpMat);

    const commandEncoder = device.createCommandEncoder();
    const textureView = context.getCurrentTexture().createView();

    const renderPass = commandEncoder.beginRenderPass({
        colorAttachments: [{
            view: textureView,
            clearValue: { r: 0.53, g: 0.81, b: 0.92, a: 1.0 },
            loadOp: "clear", storeOp: "store"
        }],
        depthStencilAttachment: {
            view: depthTexture.createView(),
            depthClearValue: 1.0, depthLoadOp: "clear", depthStoreOp: "store"
        }
    });

    renderPass.setPipeline(pipeline);
    renderPass.setBindGroup(0, bindGroup);
    renderPass.setVertexBuffer(0, vertexBuffer);
    renderPass.draw(numVertices);
    renderPass.end();

    device.queue.submit([commandEncoder.finish()]);
}

const keys = {};
function setupControls() {
    document.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
    document.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

    canvas.addEventListener('click', () => canvas.requestPointerLock());
    document.addEventListener('pointerlockchange', () => {
        if (document.pointerLockElement === canvas) {
            document.addEventListener('mousemove', onMouseMove, false);
        } else {
            document.removeEventListener('mousemove', onMouseMove, false);
        }
    });
}

function onMouseMove(e) {
    player.yaw -= e.movementX * 0.002;
    player.pitch -= e.movementY * 0.002;
    player.pitch = Math.max(-Math.PI/2, Math.min(Math.PI/2, player.pitch));
}

function updatePlayer(dt) {
    const speed = 5 * dt;
    player.vx = player.vz = 0;

    if (keys['w']) { player.vx += Math.sin(player.yaw) * speed; player.vz += Math.cos(player.yaw) * speed; }
    if (keys['s']) { player.vx -= Math.sin(player.yaw) * speed; player.vz -= Math.cos(player.yaw) * speed; }
    if (keys['a']) { player.vx += Math.cos(player.yaw) * speed; player.vz -= Math.sin(player.yaw) * speed; }
    if (keys['d']) { player.vx -= Math.cos(player.yaw) * speed; player.vz += Math.sin(player.yaw) * speed; }
    if (keys['r']) { player.x = player.z = player.yaw = player.pitch = 0; player.y = 1.7; }

    if (keys[' ']) { player.y += 0.2 }
    if (keys['shift']) { player.y -= 0.2}

    player.x += player.vx;
    player.z += player.vz;
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    context.configure({ device, format: navigator.gpu.getPreferredCanvasFormat() });
    createDepthTexture();
});

initWebGPU();