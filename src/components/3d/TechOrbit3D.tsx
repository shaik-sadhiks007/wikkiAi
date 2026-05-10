import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SkillBall {
    mesh: THREE.Mesh;
    sprite: THREE.Sprite;
    label: string;
    color: number;
    orbitRadius: number;
    orbitSpeed: number;
    orbitAngle: number;
    orbitTilt: number;
    ringIndex: number; // 0 = inner, 1 = outer
    pulsePhase: number;
}

export default function TechOrbit3D({ className = '' }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // ── Renderer ─────────────────────────────────────────────────────────────
        const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(1);
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 200);
        camera.position.set(0, 3.5, 9);
        camera.lookAt(0, 0, 0);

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
        const dirL = new THREE.DirectionalLight(0xffffff, 0.7);
        dirL.position.set(5, 8, 5); scene.add(dirL);
        const p1 = new THREE.PointLight(0x3b82f6, 4, 25); p1.position.set(-4, 2, 4); scene.add(p1);
        const p2 = new THREE.PointLight(0x8b5cf6, 3, 25); p2.position.set(4, -2, 4); scene.add(p2);
        const p3 = new THREE.PointLight(0x06b6d4, 2, 20); p3.position.set(0, 4, 2); scene.add(p3);

        // ── Helper: make canvas text sprite ──────────────────────────────────────
        function makeSprite(label: string, hexColor: number): THREE.Sprite {
            const c = document.createElement('canvas');
            c.width = 256; c.height = 90;
            const ctx = c.getContext('2d')!;
            const colorStr = `#${hexColor.toString(16).padStart(6, '0')}`;
            ctx.clearRect(0, 0, 256, 90);
            // pill background
            ctx.fillStyle = 'rgba(15,23,42,0.72)';
            ctx.beginPath();
            ctx.roundRect(4, 18, 248, 54, 27);
            ctx.fill();
            // border glow
            ctx.strokeStyle = colorStr;
            ctx.lineWidth = 2.5;
            ctx.shadowColor = colorStr;
            ctx.shadowBlur = 10;
            ctx.stroke();
            // text
            ctx.shadowBlur = 0;
            ctx.fillStyle = colorStr;
            ctx.font = 'bold 26px Inter, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, 128, 45);

            const tex = new THREE.CanvasTexture(c);
            const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
            const sprite = new THREE.Sprite(mat);
            sprite.scale.set(1.7, 0.6, 1);
            return sprite;
        }

        // ── Skill data ────────────────────────────────────────────────────────────
        const innerSkills = [
            { label: 'React', color: 0x06b6d4 },
            { label: 'Node.js', color: 0x22c55e },
            { label: 'Python', color: 0xf59e0b },
            { label: 'MongoDB', color: 0x10b981 },
            { label: 'TypeScript', color: 0x3b82f6 },
            { label: 'Docker', color: 0x38bdf8 },
        ];
        const outerSkills = [
            { label: 'AWS Cloud', color: 0xf97316 },
            { label: 'GraphQL', color: 0xe879f9 },
            { label: 'Kubernetes', color: 0x60a5fa },
            { label: 'Redis', color: 0xf87171 },
            { label: 'CI/CD', color: 0xa78bfa },
            { label: 'Next.js', color: 0xe2e8f0 },
            { label: 'PostgreSQL', color: 0x93c5fd },
            { label: 'Figma / UX', color: 0xf472b6 },
        ];

        const skillBalls: SkillBall[] = [];

        function buildRing(
            skills: { label: string; color: number }[],
            orbitRadius: number,
            orbitSpeed: number,
            tilt: number,
            ringIndex: number
        ) {
            skills.forEach((s, i) => {
                const angle = (i / skills.length) * Math.PI * 2;

                // Sphere
                const geo = new THREE.SphereGeometry(0.22, 24, 24);
                const mat = new THREE.MeshStandardMaterial({
                    color: s.color,
                    emissive: s.color,
                    emissiveIntensity: 0.6,
                    roughness: 0.15,
                    metalness: 0.8,
                });
                const mesh = new THREE.Mesh(geo, mat);
                scene.add(mesh);

                // Text sprite (slightly above ball)
                const sprite = makeSprite(s.label, s.color);
                scene.add(sprite);

                skillBalls.push({
                    mesh,
                    sprite,
                    label: s.label,
                    color: s.color,
                    orbitRadius,
                    orbitSpeed,
                    orbitAngle: angle,
                    orbitTilt: tilt,
                    ringIndex,
                    pulsePhase: Math.random() * Math.PI * 2,
                });
            });
        }

        buildRing(innerSkills, 2.4, 0.38, 0.38, 0);
        buildRing(outerSkills, 3.8, -0.22, -0.28, 1);

        // ── Orbit path rings ──────────────────────────────────────────────────────
        function makeOrbitRing(radius: number, tilt: number, color: number) {
            const geo = new THREE.TorusGeometry(radius, 0.015, 8, 128);
            const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22 });
            const ring = new THREE.Mesh(geo, mat);
            ring.rotation.x = tilt;
            scene.add(ring);
            return ring;
        }
        const innerRing = makeOrbitRing(2.4, 0.38, 0x3b82f6);
        const outerRing = makeOrbitRing(3.8, -0.28, 0x8b5cf6);

        // ── Central dodecahedron ──────────────────────────────────────────────────
        const coreGeo = new THREE.DodecahedronGeometry(0.75, 0);
        const coreMat = new THREE.MeshStandardMaterial({
            color: 0x1e3a8a,
            emissive: 0x3b82f6,
            emissiveIntensity: 0.75,
            roughness: 0.1,
            metalness: 0.95,
        });
        const core = new THREE.Mesh(coreGeo, coreMat);
        scene.add(core);

        const wireGeo2 = new THREE.DodecahedronGeometry(0.78, 0);
        const wireMat2 = new THREE.MeshBasicMaterial({ color: 0x93c5fd, wireframe: true, transparent: true, opacity: 0.25 });
        const wire = new THREE.Mesh(wireGeo2, wireMat2);
        scene.add(wire);

        // Glow
        const glGeo = new THREE.SphereGeometry(1.1, 32, 32);
        const glMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.05, side: THREE.BackSide });
        scene.add(new THREE.Mesh(glGeo, glMat));

        // Center label sprite
        const centerSprite = makeSprite('wikkiAI', 0x60a5fa);
        centerSprite.scale.set(2.0, 0.7, 1);
        centerSprite.position.set(0, -1.15, 0);
        scene.add(centerSprite);

        // ── Floating particle fog ─────────────────────────────────────────────────
        const FOG_COUNT = 70; // reduced from 150
        const fogPos = new Float32Array(FOG_COUNT * 3);
        const fogCol = new Float32Array(FOG_COUNT * 3);
        const fogVel: THREE.Vector3[] = [];
        const fogPalette = [new THREE.Color(0x3b82f6), new THREE.Color(0x8b5cf6), new THREE.Color(0x06b6d4)];
        for (let i = 0; i < FOG_COUNT; i++) {
            fogPos[i * 3] = (Math.random() - 0.5) * 10;
            fogPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
            fogPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
            const c = fogPalette[Math.floor(Math.random() * fogPalette.length)];
            fogCol[i * 3] = c.r; fogCol[i * 3 + 1] = c.g; fogCol[i * 3 + 2] = c.b;
            fogVel.push(new THREE.Vector3((Math.random() - 0.5) * 0.008, (Math.random() - 0.5) * 0.006, 0));
        }
        const fogGeo = new THREE.BufferGeometry();
        fogGeo.setAttribute('position', new THREE.BufferAttribute(fogPos, 3));
        fogGeo.setAttribute('color', new THREE.BufferAttribute(fogCol, 3));
        const fogMat = new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
        scene.add(new THREE.Points(fogGeo, fogMat));

        // ── Resize ────────────────────────────────────────────────────────────────
        const onResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);

        // ── Animation ─────────────────────────────────────────────────────────────
        let animId = 0;
        const clock = new THREE.Clock();

        let frameSkip = 0;
        const animate = () => {
            animId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            frameSkip = (frameSkip + 1) % 2;

            core.rotation.x = t * 0.2;
            core.rotation.y = t * 0.28;
            wire.rotation.x = t * 0.2;
            wire.rotation.y = t * 0.28;

            camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.025;
            camera.position.y += (3.5 + mouse.y * 0.8 - camera.position.y) * 0.025;
            camera.lookAt(0, 0, 0);

            innerRing.rotation.x = 0.38 + mouse.y * 0.12;
            outerRing.rotation.x = -0.28 + mouse.y * 0.08;

            if (frameSkip === 0) {
                p1.intensity = 4 + Math.sin(t * 1.5) * 1.2;
                p2.intensity = 3 + Math.cos(t * 1.1) * 0.9;

                skillBalls.forEach((ball) => {
                    ball.orbitAngle += ball.orbitSpeed * 0.016;
                    const tiltAngle = ball.orbitTilt + mouse.y * (ball.ringIndex === 0 ? 0.12 : 0.07);
                    const x = Math.cos(ball.orbitAngle) * ball.orbitRadius;
                    const z = Math.sin(ball.orbitAngle) * ball.orbitRadius * Math.cos(tiltAngle);
                    const y = Math.sin(ball.orbitAngle) * ball.orbitRadius * Math.sin(tiltAngle);
                    ball.mesh.position.set(x, y, z);
                    ball.mesh.rotation.y = t;
                    ball.sprite.position.set(x, y + 0.45, z);
                    (ball.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
                        0.5 + Math.sin(t * 2 + ball.pulsePhase) * 0.25;
                });

                const fpa = fogGeo.attributes.position.array as Float32Array;
                for (let i = 0; i < FOG_COUNT; i++) {
                    fpa[i * 3] += fogVel[i].x;
                    fpa[i * 3 + 1] += fogVel[i].y;
                    if (Math.abs(fpa[i * 3]) > 5) fogVel[i].x *= -1;
                    if (Math.abs(fpa[i * 3 + 1]) > 3.5) fogVel[i].y *= -1;
                }
                fogGeo.attributes.position.needsUpdate = true;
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
