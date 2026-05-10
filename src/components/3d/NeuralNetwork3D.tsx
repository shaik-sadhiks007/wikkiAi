import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface NNNode {
    mesh: THREE.Mesh;
    glow: THREE.Mesh;
    layer: number;
    indexInLayer: number;
    worldPos: THREE.Vector3;
    pulsePhase: number;
    activeTime: number;
    isActive: boolean;
}

interface NNEdge {
    line: THREE.Line;
    mat: THREE.LineBasicMaterial;
    from: NNNode;
    to: NNNode;
    signal: number;
    signalActive: boolean;
    signalDelay: number;
}

interface Particle {
    pos: THREE.Vector3;
    vel: THREE.Vector3;
}

export default function NeuralNetwork3D({ className = '' }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // ── Renderer ─────────────────────────────────────────────────────────────
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // crisp on HiDPI, capped for perf
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 200);
        camera.position.set(0, 0, 13);

        // ── Mouse ─────────────────────────────────────────────────────────────────
        const mouse = new THREE.Vector2(0, 0);
        const onMouseMove = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        };
        mount.addEventListener('mousemove', onMouseMove);

        // ── Lights ────────────────────────────────────────────────────────────────
        scene.add(new THREE.AmbientLight(0xffffff, 0.3));
        const p1 = new THREE.PointLight(0x3b82f6, 5, 30); p1.position.set(-6, 3, 4); scene.add(p1);
        const p2 = new THREE.PointLight(0x8b5cf6, 4, 30); p2.position.set(6, -3, 4); scene.add(p2);

        // ── Network topology: 4 layers ────────────────────────────────────────────
        const layerSizes = [4, 5, 5, 3];
        const layerColors = [
            new THREE.Color(0x06b6d4),
            new THREE.Color(0x3b82f6),
            new THREE.Color(0x8b5cf6),
            new THREE.Color(0x10b981),
        ];
        const layerX = [-5.5, -1.8, 1.8, 5.5];

        const nodes: NNNode[] = [];
        const edges: NNEdge[] = [];

        layerSizes.forEach((count, li) => {
            const color = layerColors[li];
            const totalH = (count - 1) * 1.6;
            for (let ni = 0; ni < count; ni++) {
                const y = ni * 1.6 - totalH / 2;
                const geo = new THREE.SphereGeometry(0.22, 12, 12); // reduced segments
                const mat = new THREE.MeshStandardMaterial({
                    color, emissive: color, emissiveIntensity: 0.6,
                    roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.95,
                });
                const mesh = new THREE.Mesh(geo, mat);
                const wp = new THREE.Vector3(layerX[li], y, 0);
                mesh.position.copy(wp);
                scene.add(mesh);

                const glowGeo = new THREE.SphereGeometry(0.33, 10, 10); // reduced
                const glowMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12, side: THREE.BackSide });
                const glow = new THREE.Mesh(glowGeo, glowMat);
                glow.position.copy(wp);
                scene.add(glow);

                nodes.push({ mesh, glow, layer: li, indexInLayer: ni, worldPos: wp.clone(), pulsePhase: Math.random() * Math.PI * 2, activeTime: 0, isActive: false });
            }
        });

        const getNodes = (li: number) => nodes.filter(n => n.layer === li);

        for (let li = 0; li < layerSizes.length - 1; li++) {
            const fromNodes = getNodes(li);
            const toNodes = getNodes(li + 1);
            fromNodes.forEach(fn => {
                toNodes.forEach(tn => {
                    const pts = [fn.worldPos.clone(), tn.worldPos.clone()];
                    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
                    const mat = new THREE.LineBasicMaterial({ color: 0x4a6080, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending });
                    const line = new THREE.Line(lineGeo, mat);
                    scene.add(line);
                    edges.push({ line, mat, from: fn, to: tn, signal: 0, signalActive: false, signalDelay: Math.random() * 3 });
                });
            });
        }

        // Signal orb
        const orbGeo = new THREE.SphereGeometry(0.08, 8, 8);
        const orbMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0 });
        const orb = new THREE.Mesh(orbGeo, orbMat);
        scene.add(orb);

        // Layer labels
        const layerLabels = ['Input', 'Hidden 1', 'Hidden 2', 'Output'];
        layerLabels.forEach((label, li) => {
            const c = document.createElement('canvas');
            c.width = 640; c.height = 200;  // high-res for sharp text
            const ctx = c.getContext('2d')!;
            const colorHex = `#${layerColors[li].getHexString()}`;
            ctx.clearRect(0, 0, 640, 200);
            // Dark background pill
            ctx.fillStyle = 'rgba(2,6,23,0.90)';
            ctx.beginPath();
            (ctx as any).roundRect(6, 6, 628, 188, 22);
            ctx.fill();
            // Coloured border
            ctx.strokeStyle = colorHex;
            ctx.lineWidth = 5;
            ctx.stroke();
            // Inner glow ring
            ctx.strokeStyle = `${colorHex}33`;
            ctx.lineWidth = 12;
            ctx.stroke();
            // Label text — white with coloured glow
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 72px Inter, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = colorHex;
            ctx.shadowBlur = 24;
            ctx.fillText(label, 320, 100);
            ctx.shadowBlur = 0;
            const tex = new THREE.CanvasTexture(c);
            tex.needsUpdate = true;
            const sm = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
            const sp = new THREE.Sprite(sm);
            sp.scale.set(2.6, 0.8, 1);
            sp.position.set(layerX[li], -5.4, 0);
            scene.add(sp);
        });

        // ── Floating particles ────────────────────────────────────────────────────
        const PC = 80; // reduced from 200
        const pPositions = new Float32Array(PC * 3);
        const pColors = new Float32Array(PC * 3);
        const particles: Particle[] = [];
        const palette = [new THREE.Color(0x3b82f6), new THREE.Color(0x8b5cf6), new THREE.Color(0x06b6d4), new THREE.Color(0x10b981)];
        for (let i = 0; i < PC; i++) {
            const c = palette[Math.floor(Math.random() * palette.length)];
            const p: Particle = {
                pos: new THREE.Vector3((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 6),
                vel: new THREE.Vector3((Math.random() - 0.5) * 0.01, (Math.random() - 0.5) * 0.008, 0),
            };
            particles.push(p);
            pPositions[i * 3] = p.pos.x; pPositions[i * 3 + 1] = p.pos.y; pPositions[i * 3 + 2] = p.pos.z;
            pColors[i * 3] = c.r; pColors[i * 3 + 1] = c.g; pColors[i * 3 + 2] = c.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
        scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
            size: 0.06, vertexColors: true, transparent: true, opacity: 0.65,
            blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
        })));

        // ── Resize ────────────────────────────────────────────────────────────────
        const onResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);

        // ── Animation loop ────────────────────────────────────────────────────────
        let animId = 0;
        const clock = new THREE.Clock();
        let signalTimer = 0;
        let currentEdgeIdx = 0;
        let frameSkip = 0;

        const animate = () => {
            animId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            frameSkip = (frameSkip + 1) % 2;

            // Camera sway
            camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.025;
            camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.025;
            camera.lookAt(0, 0, 0);

            // Pulse lights
            p1.intensity = 5 + Math.sin(t * 1.4) * 1.5;
            p2.intensity = 4 + Math.cos(t * 1.1) * 1.2;

            // Node pulse + glow (every other frame)
            if (frameSkip === 0) {
                nodes.forEach((node) => {
                    const pulse = 0.5 + Math.sin(t * 1.8 + node.pulsePhase) * 0.3;
                    (node.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
                    node.glow.scale.setScalar(1 + Math.sin(t * 2 + node.pulsePhase) * 0.15);
                    node.mesh.position.y = node.worldPos.y + Math.sin(t * 0.6 + node.pulsePhase) * 0.08;
                    node.glow.position.y = node.mesh.position.y;
                });
            }

            // Signal orb traveling along edges
            signalTimer += 0.016;
            if (signalTimer > 0.5) { // less frequent
                signalTimer = 0;
                edges[currentEdgeIdx].signalActive = true;
                edges[currentEdgeIdx].signal = 0;
                currentEdgeIdx = (currentEdgeIdx + 1) % edges.length;
            }

            let orbVisible = false;
            edges.forEach((edge) => {
                if (edge.signalActive) {
                    edge.signal += 0.03;
                    if (edge.signal >= 1) { edge.signal = 0; edge.signalActive = false; }
                    const a = edge.from.worldPos;
                    const b = edge.to.worldPos;
                    orb.position.lerpVectors(a, b, edge.signal);
                    orbMat.color.lerpColors(layerColors[edge.from.layer], layerColors[edge.to.layer], edge.signal);
                    orbMat.opacity = Math.sin(edge.signal * Math.PI) * 0.95;
                    orbVisible = true;
                }
                // Edge opacity pulse: every other frame only
                if (frameSkip === 1) {
                    edge.mat.opacity = 0.35 + Math.sin(t * 0.8 + edge.signalDelay) * 0.12;
                }
            });
            if (!orbVisible) orbMat.opacity = 0;

            // Particles drift (every other frame)
            if (frameSkip === 1) {
                const pa = pGeo.attributes.position.array as Float32Array;
                for (let i = 0; i < PC; i++) {
                    particles[i].pos.add(particles[i].vel);
                    if (particles[i].pos.x > 9) particles[i].pos.x = -9;
                    if (particles[i].pos.x < -9) particles[i].pos.x = 9;
                    if (particles[i].pos.y > 6) particles[i].pos.y = -6;
                    if (particles[i].pos.y < -6) particles[i].pos.y = 6;
                    pa[i * 3] = particles[i].pos.x;
                    pa[i * 3 + 1] = particles[i].pos.y;
                    pa[i * 3 + 2] = particles[i].pos.z;
                }
                pGeo.attributes.position.needsUpdate = true;
            }

            renderer.render(scene, camera);
        };
        animate();

        return () => {
            cancelAnimationFrame(animId);
            mount.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className={`w-full h-full ${className}`} style={{ cursor: 'crosshair', willChange: 'transform', touchAction: 'pan-y' }} />;
}
