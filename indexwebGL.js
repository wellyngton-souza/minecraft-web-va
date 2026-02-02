
const canvas = document.getElementById('ok');
const player = { x: 4, y: 2.8, z: 4, yaw: 0, pitch: 0, vx: 0, vz: 0 };

// ✅ MUNDO VOXEL CORRIGIDO - SEM ERROS DE ITERAÇÃO
const world = [
    // Y=0: Plataforma principal
    [
        [1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1]
    ],
    // Y=1: Pilares coloridos
    [
        [1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,0,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1]
    ],
    // Y=2: Plataforma elevada
    [
        [0,0,0,0,1,1,0,0,0,0],
        [0,0,0,1,1,1,1,0,0,0],
        [0,0,1,1,1,1,1,1,0,0],
        [0,1,1,1,1,1,1,1,1,0],
        [1,1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1,1],
        [0,1,1,1,1,1,1,1,1,0],
        [0,0,1,1,1,1,1,1,0,0]
    ],
    [
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,2,0,0,0,0,0],
        [0,0,0,0,0,3,0,0,0,0],
        [0,0,0,5,0,0,4,0,0,0],
        [0,0,0,0,0,0,0,0,0,0],
        [0,0,0,0,6,0,0,0,0,0],
        [0,0,0,0,0,0,0,0,0,0]
    ],
];

const BLOCK_TYPES = {
    1: [{name:'top',color:[1,0.3,0.3]},{name:'bottom',color:[0.6,0.1,0.1]},{name:'front',color:[0.9,0.2,0.2]},{name:'back',color:[0.8,0,0.6]},{name:'right',color:[1,0.8,0.2]},{name:'left',color:[0.2,0.8,0.9]}],
    2: [{name:'top',color:[0.3,1,0.3]},{name:'bottom',color:[0.1,0.6,0.1]},{name:'front',color:[0.2,0.9,0.2]},{name:'back',color:[0.2,0.8,0.6]},{name:'right',color:[0.6,1,0.3]},{name:'left',color:[0.7,1,0.7]}],
    3: [{name:'top',color:[0.3,0.3,1]},{name:'bottom',color:[0.1,0.1,0.6]},{name:'front',color:[0.2,0.3,0.9]},{name:'back',color:[0.6,0.4,1]},{name:'right',color:[0.4,0.5,1]},{name:'left',color:[0.8,0.8,1]}],
    4: [{name:'top',color:[1,0.8,0.2]},{name:'bottom',color:[0.8,0.5,0.1]},{name:'front',color:[1,0.9,0.2]},{name:'back',color:[1,0.6,0.2]},{name:'right',color:[1,0.6,0]},{name:'left',color:[1,0.9,0.5]}],
    5: [{name:'top',color:[1,0.8,0.2], image: "feaccfc8b29b2bfcf6044397ab5f5f11.jpg"},{name:'bottom',color:[0.8,0.5,0.1]},{name:'front',color:[1,0.9,0.2]},{name:'back',color:[1,0.6,0.2]},{name:'right',color:[1,0.6,0]},{name:'left',color:[1,0.9,0.5]}],
    6: [{name:'top',color:[1,0.8,0.2], image: "354a097b276e66d2afef8dbc17a8e4b9.jpg"},{name:'bottom',color:[0.8,0.5,0.1]},{name:'front',color:[1,0.9,0.2]},{name:'back',color:[1,0.6,0.2]},{name:'right',color:[1,0.6,0]},{name:'left',color:[1,0.9,0.5]}],
};

const TEXTURE_MAP = {
    'feaccfc8b29b2bfcf6044397ab5f5f11.jpg': null,
    '354a097b276e66d2afef8dbc17a8e4b9.jpg': null
};

let textureCache = new Map();

async function loadTexture(filename) {
    if (textureCache.has(filename)) return textureCache.get(filename);
    
    try {
        const response = await fetch(filename);
        const imageBlob = await response.blob();
        const imageBitmap = await createImageBitmap(imageBlob);
        
        const texture = device.createTexture({
            size: [256, 256, 1],
            format: 'rgba8unorm',
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
        });
        
        device.queue.copyExternalImageToTexture(
            { source: imageBitmap },
            { texture },
            [256, 256]
        );
        
        textureCache.set(filename, texture);
        console.log(`✅ Textura carregada: ${filename}`);
        return texture;
    } catch (error) {
        console.error(`❌ Erro ao carregar textura ${filename}:`, error);
        return null;
    }
}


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
let device, context, pipeline, uniformBuffer, bindGroup, vertexBuffer, depthTexture, topTexture, topSampler;
let numVertices = 0;

const shaderCode = `
    @group(0) @binding(0) var<uniform> mvp: mat4x4<f32>;
    @group(0) @binding(1) var topTexture: texture_2d<f32>;
    @group(0) @binding(2) var topSampler: sampler;
    
    struct VertexOutput {
        @builtin(position) clip_position: vec4<f32>,
        @location(0) color: vec3<f32>,
        @location(1) @interpolate(flat) faceType: u32,
        @location(2) @interpolate(linear) texCoords: vec2<f32>
    };
    
    @vertex fn vs_main(
        @location(0) position: vec3<f32>,
        @location(1) color: vec3<f32>,
        @location(2) faceType: u32,
        @location(3) texU: f32,
        @location(4) texV: f32
    ) -> VertexOutput {
        var out: VertexOutput;
        out.clip_position = mvp * vec4(position, 1.0);
        out.color = color;
        out.faceType = faceType;
        out.texCoords = vec2(texU, texV);
        return out;
    }
    
    @fragment fn fs_main(in: VertexOutput) -> @location(0) vec4f {
        if (in.faceType == 0u) {
            return textureSample(topTexture, topSampler, in.texCoords);
        }
        return vec4(in.color, 1.0);
    }
`;

async function initWebGPU() {
    if (!navigator.gpu) return alert("🛑 WebGPU não suportado!");
    
    const adapter = await navigator.gpu.requestAdapter();
    device = await adapter.requestDevice();
    context = canvas.getContext("webgpu");
    const format = navigator.gpu.getPreferredCanvasFormat();
    
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    context.configure({ device, format });
    
    uniformBuffer = device.createBuffer({ size: 64, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    
    const shaderModule = device.createShaderModule({ code: shaderCode });
    const bindGroupLayout = device.createBindGroupLayout({
        entries: [
            { binding: 0, visibility: GPUShaderStage.VERTEX, buffer: { type: "uniform" } },
            { binding: 1, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: "float" } },
            { binding: 2, visibility: GPUShaderStage.FRAGMENT, sampler: {} }
        ]
    });
    
    pipeline = device.createRenderPipeline({
        layout: device.createPipelineLayout({ bindGroupLayouts: [bindGroupLayout] }),
        vertex: {
            module: shaderModule, entryPoint: "vs_main",
            buffers: [{
                arrayStride: 36,
                attributes: [
                    { shaderLocation: 0, offset: 0, format: "float32x3" },
                    { shaderLocation: 1, offset: 12, format: "float32x3" },
                    { shaderLocation: 2, offset: 24, format: "uint32" },
                    { shaderLocation: 3, offset: 28, format: "float32" },
                    { shaderLocation: 4, offset: 32, format: "float32" }
                ]
            }]
        },
        fragment: { module: shaderModule, entryPoint: "fs_main", targets: [{ format }] },
        primitive: { topology: "triangle-list", cullMode: "back", frontFace: "ccw" },
        depthStencil: { format: "depth24plus", depthWriteEnabled: true, depthCompare: "less" }
    });
    
    topSampler = device.createSampler({ magFilter: 'linear', minFilter: 'linear' });
    await generateWorld();
    createDepthTexture();
    setupControls();
    requestAnimationFrame(gameLoop);
}

async function generateWorld() {
    const vertices = [];

    const texturePromises = Object.keys(TEXTURE_MAP).map(filename => loadTexture(filename));
    await Promise.all(texturePromises);
    
    // ✅ 2. USA PRIMEIRA TEXTURA DO CACHE (em vez de HTML)
    const firstTexture = Array.from(textureCache.values())[1];
    if (firstTexture) {
        topTexture = firstTexture; // ← AQUI!
    }
    
    // ✅ LOOP SEGURO - sem erros de iteração
    for (let y = 0; y < world.length; y++) {
        const layerY = world[y];
        if (!layerY || !layerY) continue;
        
        for (let z = 0; z < layerY.length; z++) {
            for (let x = 0; x < layerY[z]?.length || 0; x++) {
                const blockType = layerY[z]?.[x];
                if (!blockType || blockType === 0) continue;
                
                const bx = x - 5, by = y, bz = z;
                const faces = BLOCK_TYPES[blockType];
                
                for (let f = 0; f < faces.length; f++) {
                    const face = faces[f];
                    
                    // OUTRAS FACES (faceType = 1)
                    const faceType = 1; const u = 0; const v = 0;

                    if (face.name === 'top') {
                        if (face?.image && textureCache.has(face.image)){
                            topTexture = Array.from(textureCache.values())[Object.keys(TEXTURE_MAP).indexOf(face.image)];
                            // FACE TOP COM TEXTURA (faceType = 0)
                            vertices.push(
                                bx,by+1,bz+1, ...face.color, 0,0,0,     // v0: XYZ RGB faceType UV
                                bx+1,by+1,bz+1, ...face.color, 0,1,0,   // v1
                                bx+1,by+1,bz, ...face.color, 0,1,1,     // v2
                                bx,by+1,bz+1, ...face.color, 0,0,0,     // v0
                                bx+1,by+1,bz, ...face.color, 0,1,1,     // v2  
                                bx,by+1,bz, ...face.color, 0,0,1        // v3
                            );
                            continue;
                        }

                        vertices.push(
                            bx,by+1,bz+1, ...face.color,faceType,u,v,
                            bx+1,by+1,bz+1, ...face.color,faceType,u,v,
                            bx+1,by+1,bz, ...face.color,faceType,u,v,
                            bx,by+1,bz+1, ...face.color,faceType,u,v,
                            bx+1,by+1,bz, ...face.color,faceType,u,v,
                            bx,by+1,bz, ...face.color,faceType,u,v
                        );
                    } else if (face.name === 'bottom') {
                        vertices.push(
                            bx+1,by,bz+1,...face.color,faceType,u,v,
                            bx,by,bz+1,...face.color,faceType,u,v,
                            bx,by,bz,...face.color,faceType,u,v,
                            bx+1,by,bz+1,...face.color,faceType,u,v,
                            bx,by,bz,...face.color,faceType,u,v,
                            bx+1,by,bz,...face.color,faceType,u,v
                        );
                    } else if (face.name === 'front') {
                        vertices.push(
                            bx,by,bz+1,...face.color,faceType,u,v,
                            bx+1,by,bz+1,...face.color,faceType,u,v,
                            bx+1,by+1,bz+1,...face.color,faceType,u,v,
                            bx,by,bz+1,...face.color,faceType,u,v,
                            bx+1,by+1,bz+1,...face.color,faceType,u,v,
                            bx,by+1,bz+1,...face.color,faceType,u,v
                        );
                    } else if (face.name === 'back') {
                        vertices.push(
                            bx+1,by,bz,...face.color,faceType,u,v,
                            bx,by,bz,...face.color,faceType,u,v,
                            bx,by+1,bz,...face.color,faceType,u,v,
                            bx+1,by,bz,...face.color,faceType,u,v,
                            bx,by+1,bz,...face.color,faceType,u,v,
                            bx+1,by+1,bz,...face.color,faceType,u,v
                        );
                    } else if (face.name === 'right') {
                        vertices.push(
                            bx,by,bz+1,...face.color,faceType,u,v,
                            bx,by+1,bz+1,...face.color,faceType,u,v,
                            bx,by+1,bz,...face.color,faceType,u,v,
                            bx,by,bz+1,...face.color,faceType,u,v,
                            bx,by+1,bz,...face.color,faceType,u,v,
                            bx,by,bz,...face.color,faceType,u,v
                        );
                    } else if (face.name === 'left') {
                        vertices.push(
                            bx+1,by+1,bz+1,...face.color,faceType,u,v,
                            bx+1,by,bz+1,...face.color,faceType,u,v,
                            bx+1,by,bz,...face.color,faceType,u,v,
                            bx+1,by+1,bz+1,...face.color,faceType,u,v,
                            bx+1,by,bz,...face.color,faceType,u,v,
                            bx+1,by+1,bz,...face.color,faceType,u,v
                        );
                    }
                }
            }
        }
    }
    
    numVertices = vertices.length / 9;
    console.log(`✅ ${numVertices.toLocaleString()} vértices | Mundo gerado!`);
    
    vertexBuffer = device.createBuffer({
        size: vertices.length * 4,
        usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    });
    device.queue.writeBuffer(vertexBuffer, 0, new Float32Array(vertices));
    
    bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
            { binding: 0, resource: { buffer: uniformBuffer } },
            { binding: 1, resource: topTexture.createView() },
            { binding: 2, resource: topSampler }
        ]
    });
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
    const projMat = mat4_perspective(Math.PI/3, canvas.width/canvas.height, 0.1, 100);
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
    if (keys['r']) { player.x = 4; player.z = 4; player.y = 2.8; player.yaw = player.pitch = 0; }
    if (keys[' ']) player.y += speed * 2;
    if (keys['shift']) player.y -= speed * 2;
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