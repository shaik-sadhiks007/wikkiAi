import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface TechNode {
    mesh: THREE.Mesh;
    vel: THREE.Vector3;
    basePos: THREE.Vector3;
    phase: number;
}

interface Particle {
    pos: THREE.Vector3;
    vel: THREE.Vector3;
    color: THREE.Color;
}

interface Ripple {
    mesh: THREE.Mesh;
    mat: THREE.MeshBasicMaterial;
    age: number;
    maxAge: number;
}

interface Meteor {
    mesh: THREE.Mesh;
    trail: THREE.Mesh[];
    vel: THREE.Vector3;
    life: number;
    maxLife: number;
}

export default function HeroScene3D({ className = '' }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // ── Renderer ────────────────────────────────────────────────────────────
        const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(1); // cap at 1 – biggest single perf win
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(65, mount.clientWidth / mount.clientHeight, 0.1, 200);
        camera.position.set(0, 0, 12);

        // ── Mouse ────────────────────────────────────────────────────────────────
        const mouse = new THREE.Vector2(9999, 9999);
        const mouse3D = new THREE.Vector3();
        const onMouseMove = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            mouse3D.set(mouse.x * 8, mouse.y * 4.5, 0);
        };
        mount.addEventListener('mousemove', onMouseMove);

        // ── Click ripples ────────────────────────────────────────────────────────
        const ripples: Ripple[] = [];
        const rippleColors = [0x3b82f6, 0x06b6d4, 0x8b5cf6, 0x10b981, 0xf59e0b];

        const spawnRipple = (worldX: number, worldY: number) => {
            const col = rippleColors[Math.floor(Math.random() * rippleColors.length)];
            // Only 2 rings per click (was 3)
            for (let r = 0; r < 2; r++) {
                const mat = new THREE.MeshBasicMaterial({
                    color: col, transparent: true, opacity: 0.6 - r * 0.15,
                    wireframe: true, side: THREE.DoubleSide,
                });
                const geo = new THREE.TorusGeometry(0.01, 0.04, 6, 32); // reduced segments
                const mesh = new THREE.Mesh(geo, mat);
                mesh.position.set(worldX, worldY, 0.5);
                mesh.rotation.x = Math.PI / 2;
                scene.add(mesh);
                ripples.push({ mesh, mat, age: r * 0.12, maxAge: 1.4 + r * 0.2 });
            }
        };

        const onClick = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            const cx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const cy = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            spawnRipple(cx * 8, cy * 4.5);
        };
        mount.addEventListener('click', onClick);

        // ── Shooting stars / meteors ──────────────────────────────────────────────
        const meteors: Meteor[] = [];
        const meteorColors = [
            new THREE.Color(0x93c5fd),
            new THREE.Color(0xc4b5fd),
            new THREE.Color(0x67e8f9),
        ];
        const TRAIL_LEN = 5; // was 10

        const spawnMeteor = () => {
            const col = meteorColors[Math.floor(Math.random() * meteorColors.length)];
            const speed = 0.1 + Math.random() * 0.1;
            const angle = Math.PI * (1.1 + Math.random() * 0.3);
            const vel = new THREE.Vector3(Math.cos(angle) * speed, Math.sin(angle) * speed, 0);

            const headGeo = new THREE.SphereGeometry(0.07, 5, 5); // reduced segments
            const headMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 });
            const head = new THREE.Mesh(headGeo, headMat);
            head.position.set(8 + Math.random() * 4, 3 + Math.random() * 3, -1 - Math.random() * 2);
            scene.add(head);

            const trail: THREE.Mesh[] = [];
            for (let i = 0; i < TRAIL_LEN; i++) {
                const tg = new THREE.SphereGeometry(0.04 * (1 - i / TRAIL_LEN), 4, 4); // reduced segments
                const tm = new THREE.MeshBasicMaterial({
                    color: col, transparent: true,
                    opacity: (1 - i / TRAIL_LEN) * 0.5,
                });
                const t = new THREE.Mesh(tg, tm);
                t.position.copy(head.position);
                scene.add(t);
                trail.push(t);
            }

            meteors.push({ mesh: head, trail, vel, life: 0, maxLife: 80 + Math.random() * 30 });
        };

        // spawn 2 initial meteors (was 3)
        for (let i = 0; i < 2; i++) setTimeout(() => spawnMeteor(), i * 1500);

        // ── Holographic typing terminal overlay ───────────────────────────────────
        const termCanvas = document.createElement('canvas');
        termCanvas.width = 480;
        termCanvas.height = 280;
        const termTex = new THREE.CanvasTexture(termCanvas);
        const termSpriteMat = new THREE.SpriteMaterial({ map: termTex, transparent: true, depthWrite: false, opacity: 0.88 });
        const termSprite = new THREE.Sprite(termSpriteMat);
        termSprite.scale.set(4.8, 2.8, 1);
        termSprite.position.set(4.5, -1.2, 0.5);
        scene.add(termSprite);

        const codeLines = [
            '> const learn = () => {',
            '    return skills.map(s => s.master());',
            '> class Developer extends Hero {',
            '    constructor() { super("wikkiAI"); }',
            '> npm install future-career',
            '✔ Building your tech stack...',
            '> git commit -m "leveled up"',
            '> node dreams.js ✨',
        ];
        let termLineIdx = 0;
        let termCharIdx = 0;
        let termDisplayLines: string[] = [];
        let termLastUpdate = 0;

        const drawTerminal = (now: number) => {
            if (now - termLastUpdate < 200) return; // ~5fps – plenty for text
            termLastUpdate = now;

            const ctx = termCanvas.getContext('2d')!;
            ctx.clearRect(0, 0, 480, 280);

            ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
            ctx.beginPath();
            (ctx as any).roundRect(4, 4, 472, 272, 14);
            ctx.fill();

            ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            (ctx as any).roundRect(4, 4, 472, 272, 14);
            ctx.stroke();

            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(22, 22, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(38, 22, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(54, 22, 5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(148, 163, 184, 0.5)';
            ctx.font = '11px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('wikkiAI — terminal', 240, 25);

            ctx.font = '13px "Courier New", monospace';
            ctx.textAlign = 'left';
            const maxDisplay = 7;
            const startLine = Math.max(0, termDisplayLines.length - maxDisplay);
            termDisplayLines.slice(startLine).forEach((line, i) => {
                const yPos = 50 + i * 28;
                if (line.startsWith('>')) {
                    ctx.fillStyle = '#4ade80';
                } else if (line.startsWith('✔')) {
                    ctx.fillStyle = '#22d3ee';
                } else {
                    ctx.fillStyle = '#93c5fd';
                }
                ctx.fillText(line, 16, yPos);
            });

            if (Math.floor(now / 500) % 2 === 0) {
                const cursorY = 50 + Math.min(termDisplayLines.length, maxDisplay) * 28 - 18;
                ctx.fillStyle = '#60a5fa';
                ctx.fillRect(16, cursorY, 8, 16);
            }

            termTex.needsUpdate = true;

            const currentLine = codeLines[termLineIdx];
            if (termCharIdx <= currentLine.length) {
                if (termDisplayLines.length < termLineIdx + 1) termDisplayLines.push('');
                termDisplayLines[termLineIdx] = currentLine.slice(0, termCharIdx);
                termCharIdx++;
            } else {
                setTimeout(() => {
                    termLineIdx = (termLineIdx + 1) % codeLines.length;
                    termCharIdx = 0;
                    if (termLineIdx === 0) termDisplayLines = [];
                }, 500);
            }
        };

        // ── Lighting ─────────────────────────────────────────────────────────────
        scene.add(new THREE.AmbientLight(0xffffff, 0.4));
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 8, 5);
        scene.add(dirLight);
        const bluePoint = new THREE.PointLight(0x3b82f6, 3, 30);
        bluePoint.position.set(-5, 3, 3);
        scene.add(bluePoint);
        const cyanPoint = new THREE.PointLight(0x06b6d4, 2.5, 30);
        cyanPoint.position.set(5, -3, 3);
        scene.add(cyanPoint);

        // ── Tech bubbles ──────────────────────────────────────────────────────────
        const techData = [
            { label: 'React', color: 0x06b6d4, pos: [-5, 2.5, -1] },
            { label: 'JavaScript', color: 0xf59e0b, pos: [5, 2.2, -1] },
            { label: 'TypeScript', color: 0x3b82f6, pos: [-4.5, -2.2, -0.5] },
            { label: 'Node.js', color: 0x22c55e, pos: [4.8, -2.5, -0.5] },
            { label: 'CSS3', color: 0x8b5cf6, pos: [-2.5, 3.2, -1.5] },
            { label: 'Python', color: 0xf97316, pos: [2.5, 3.0, -1.5] },
            { label: 'Docker', color: 0x06b6d4, pos: [5.5, 0.2, -1] },
            { label: 'AI / ML', color: 0xc084fc, pos: [-1, -3.2, -1] },
        ]; // reduced from 12 to 8 nodes

        const techNodes: TechNode[] = [];
        const sharedSpriteCanvas = document.createElement('canvas');
        sharedSpriteCanvas.width = 256;
        sharedSpriteCanvas.height = 128;

        techData.forEach((td) => {
            const geo = new THREE.SphereGeometry(0.38, 16, 16); // reduced from 32,32
            const mat = new THREE.MeshStandardMaterial({
                color: td.color, emissive: td.color, emissiveIntensity: 0.55,
                roughness: 0.15, metalness: 0.75, transparent: true, opacity: 0.92,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(...(td.pos as [number, number, number]));
            scene.add(mesh);

            const ctx2 = sharedSpriteCanvas.getContext('2d')!;
            ctx2.clearRect(0, 0, 256, 128);
            ctx2.fillStyle = `#${td.color.toString(16).padStart(6, '0')}`;
            ctx2.font = 'bold 28px Inter, sans-serif';
            ctx2.textAlign = 'center';
            ctx2.textBaseline = 'middle';
            ctx2.shadowColor = ctx2.fillStyle;
            ctx2.shadowBlur = 14;
            ctx2.fillText(td.label, 128, 64);
            const tex = new THREE.CanvasTexture(sharedSpriteCanvas);
            const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false });
            const sprite = new THREE.Sprite(spriteMat);
            sprite.scale.set(1.8, 0.7, 1);
            sprite.position.set(...(td.pos as [number, number, number]));
            sprite.position.y += 0.62;
            scene.add(sprite);

            techNodes.push({
                mesh,
                vel: new THREE.Vector3((Math.random() - 0.5) * 0.015, (Math.random() - 0.5) * 0.01, 0),
                basePos: new THREE.Vector3(...(td.pos as [number, number, number])),
                phase: Math.random() * Math.PI * 2,
            });
        });

        // ── Particle field ────────────────────────────────────────────────────────
        const PARTICLE_COUNT = 150; // reduced from 350
        const particles: Particle[] = [];
        const pPositions = new Float32Array(PARTICLE_COUNT * 3);
        const pColors = new Float32Array(PARTICLE_COUNT * 3);
        const palette = [
            new THREE.Color(0x3b82f6), new THREE.Color(0x8b5cf6),
            new THREE.Color(0x06b6d4), new THREE.Color(0x10b981), new THREE.Color(0xf59e0b),
        ];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const c = palette[Math.floor(Math.random() * palette.length)];
            const p: Particle = {
                pos: new THREE.Vector3((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 6),
                vel: new THREE.Vector3((Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.009, 0),
                color: c,
            };
            particles.push(p);
            pPositions[i * 3] = p.pos.x; pPositions[i * 3 + 1] = p.pos.y; pPositions[i * 3 + 2] = p.pos.z;
            pColors[i * 3] = c.r; pColors[i * 3 + 1] = c.g; pColors[i * 3 + 2] = c.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
        const pMat = new THREE.PointsMaterial({
            size: 0.07, vertexColors: true, transparent: true, opacity: 0.75,
            sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false,
        });
        scene.add(new THREE.Points(pGeo, pMat));

        // ── Central icosahedron ───────────────────────────────────────────────────
        const coreMesh = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.85, 1),
            new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x3b82f6, emissiveIntensity: 0.7, roughness: 0.1, metalness: 0.95 })
        );
        scene.add(coreMesh);
        const wireMesh = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.87, 1),
            new THREE.MeshBasicMaterial({ color: 0x93c5fd, wireframe: true, transparent: true, opacity: 0.3 })
        );
        scene.add(wireMesh);
        scene.add(new THREE.Mesh(
            new THREE.SphereGeometry(1.3, 16, 16), // reduced segments
            new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.06, side: THREE.BackSide })
        ));

        // Orbit ring + dots
        const orbitRing = new THREE.Mesh(
            new THREE.TorusGeometry(2.2, 0.018, 6, 80), // reduced segments
            new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.25 })
        );
        orbitRing.rotation.x = Math.PI / 2.2;
        scene.add(orbitRing);
        const orbitDot = new THREE.Mesh(
            new THREE.SphereGeometry(0.1, 8, 8), // reduced
            new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x06b6d4, emissiveIntensity: 1 })
        );
        scene.add(orbitDot);
        const orbitDot2 = new THREE.Mesh(
            new THREE.SphereGeometry(0.08, 8, 8), // reduced
            new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 1 })
        );
        scene.add(orbitDot2);

        // ── Resize ────────────────────────────────────────────────────────────────
        const onResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);

        // ── Animation loop (capped at 30 fps) ────────────────────────────────────
        let animId = 0;
        let isVisible = true;
        const clock = new THREE.Clock();
        const tmpVec = new THREE.Vector3();
        let meteorTimer = 0;
        let frameSkip = 0;
        const FPS_INTERVAL = 1000 / 30; // 30 fps cap
        let lastFrameTime = 0;

        // Pause rendering when off-screen
        const observer = new IntersectionObserver(
            (entries) => { isVisible = entries[0].isIntersecting; },
            { threshold: 0.01 }
        );
        observer.observe(mount);

        const animate = (timestamp: number) => {
            animId = requestAnimationFrame(animate);
            if (!isVisible) return;

            const elapsed = timestamp - lastFrameTime;
            if (elapsed < FPS_INTERVAL) return; // skip frame to cap fps
            lastFrameTime = timestamp - (elapsed % FPS_INTERVAL);

            const t = clock.getElapsedTime();
            const now = performance.now();
            frameSkip = (frameSkip + 1) % 2;

            // Core (every frame – cheap)
            coreMesh.rotation.x = t * 0.18; coreMesh.rotation.y = t * 0.25;
            wireMesh.rotation.x = t * 0.18; wireMesh.rotation.y = t * 0.25;

            // Orbit dots (every frame – cheap)
            orbitRing.rotation.y = t * 0.4;
            const oA = t * 0.9, oR = 2.2;
            orbitDot.position.set(Math.cos(oA) * oR, Math.sin(oA * 0.4) * 0.6, Math.sin(oA) * oR * 0.45);
            orbitDot2.position.set(Math.cos(oA + Math.PI) * oR, Math.sin((oA + Math.PI) * 0.4) * 0.6, Math.sin(oA + Math.PI) * oR * 0.45);

            // Pulse lights (every frame – cheap)
            bluePoint.intensity = 3 + Math.sin(t * 1.5) * 0.8;
            cyanPoint.intensity = 2.5 + Math.cos(t * 1.2) * 0.6;

            // Tech nodes float + repel (expensive, every other frame)
            if (frameSkip === 0) {
                techNodes.forEach((node, ni) => {
                    tmpVec.copy(node.mesh.position).sub(mouse3D);
                    const dist = tmpVec.length();
                    if (dist < 2.5) {
                        node.vel.addScaledVector(tmpVec.normalize(), (2.5 - dist) / 2.5 * 0.04);
                    }
                    tmpVec.copy(node.basePos).sub(node.mesh.position);
                    node.vel.addScaledVector(tmpVec, 0.025);
                    node.vel.multiplyScalar(0.88);
                    node.mesh.position.add(node.vel);
                    node.mesh.position.y += Math.sin(t * 0.6 + node.phase) * 0.015;
                    node.mesh.position.x += Math.cos(t * 0.4 + node.phase) * 0.01;
                    node.mesh.rotation.y = t * 0.4;
                    (node.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
                        0.45 + Math.sin(t * 1.8 + ni) * 0.2;
                });
            }

            // Particles (every other frame – most expensive per frame)
            if (frameSkip === 1) {
                const posArr = pGeo.attributes.position.array as Float32Array;
                for (let i = 0; i < PARTICLE_COUNT; i++) {
                    const p = particles[i];
                    p.pos.add(p.vel);
                    if (p.pos.x > 9) p.pos.x = -9;
                    if (p.pos.x < -9) p.pos.x = 9;
                    if (p.pos.y > 5.5) p.pos.y = -5.5;
                    if (p.pos.y < -5.5) p.pos.y = 5.5;
                    posArr[i * 3] = p.pos.x; posArr[i * 3 + 1] = p.pos.y; posArr[i * 3 + 2] = p.pos.z;
                }
                pGeo.attributes.position.needsUpdate = true;
            }

            // Ripples
            for (let i = ripples.length - 1; i >= 0; i--) {
                const rp = ripples[i];
                rp.age += 0.033;
                const progress = rp.age / rp.maxAge;
                rp.mesh.scale.setScalar(1 + progress * 18);
                rp.mat.opacity = (1 - progress) * 0.55;
                if (rp.age >= rp.maxAge) {
                    scene.remove(rp.mesh);
                    rp.mesh.geometry.dispose();
                    (rp.mesh.material as THREE.Material).dispose();
                    ripples.splice(i, 1);
                }
            }

            // Meteor spawner
            meteorTimer += 0.033;
            if (meteorTimer > 5 + Math.random() * 3) {
                meteorTimer = 0;
                spawnMeteor();
            }

            // Meteors
            for (let i = meteors.length - 1; i >= 0; i--) {
                const m = meteors[i];
                for (let k = m.trail.length - 1; k > 0; k--) {
                    m.trail[k].position.copy(m.trail[k - 1].position);
                }
                if (m.trail.length > 0) m.trail[0].position.copy(m.mesh.position);
                m.mesh.position.add(m.vel);
                m.life++;
                const alpha = 1 - m.life / m.maxLife;
                (m.mesh.material as THREE.MeshBasicMaterial).opacity = alpha;
                m.trail.forEach((seg, ti) => {
                    (seg.material as THREE.MeshBasicMaterial).opacity = alpha * (1 - ti / TRAIL_LEN) * 0.5;
                });
                if (m.life >= m.maxLife || m.mesh.position.x < -12) {
                    scene.remove(m.mesh);
                    m.trail.forEach(seg => scene.remove(seg));
                    meteors.splice(i, 1);
                }
            }

            // Typing terminal (throttled internally)
            drawTerminal(now);

            // Camera sway
            camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.03;
            camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.03;
            camera.lookAt(0, 0, 0);

            renderer.render(scene, camera);
        };
        animate(0);

        return () => {
            cancelAnimationFrame(animId);
            observer.disconnect();
            mount.removeEventListener('mousemove', onMouseMove);
            mount.removeEventListener('click', onClick);
            window.removeEventListener('resize', onResize);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className={`w-full h-full ${className}`} style={{ cursor: 'crosshair', touchAction: 'pan-y' }} />;
}
