import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HelixBead {
    mesh: THREE.Mesh;
    ring: THREE.Mesh;
    sprite: THREE.Sprite;
    t: number;        // 0..1 position along helix
    label: string;
    color: THREE.Color;
    pulsePhase: number;
}

export default function LearningPath3D({ className = '' }: { className?: string }) {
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
        const camera = new THREE.PerspectiveCamera(65, mount.clientWidth / mount.clientHeight, 0.1, 200);
        camera.position.set(0, 0, 11);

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
        const pl1 = new THREE.PointLight(0x3b82f6, 5, 25); pl1.position.set(-4, 3, 5); scene.add(pl1);
        const pl2 = new THREE.PointLight(0xa855f7, 4, 25); pl2.position.set(4, -3, 5); scene.add(pl2);
        const pl3 = new THREE.PointLight(0x06b6d4, 3, 18); pl3.position.set(0, 5, 3); scene.add(pl3);

        // ── Helix helper ──────────────────────────────────────────────────────────
        const HELIX_RADIUS = 2.5;
        const HELIX_HEIGHT = 9;   // total height
        const HELIX_TURNS = 3;

        function helixPos(t: number, strand: number): THREE.Vector3 {
            const angle = t * Math.PI * 2 * HELIX_TURNS + strand * Math.PI;
            const y = t * HELIX_HEIGHT - HELIX_HEIGHT / 2;
            return new THREE.Vector3(
                Math.cos(angle) * HELIX_RADIUS,
                y,
                Math.sin(angle) * HELIX_RADIUS,
            );
        }

        // ── Build DNA Helix tube (two strands) ───────────────────────────────────
        const STRAND_POINTS = 80; // reduced from 200

        for (let strand = 0; strand < 2; strand++) {
            const pts: THREE.Vector3[] = [];
            for (let i = 0; i <= STRAND_POINTS; i++) {
                pts.push(helixPos(i / STRAND_POINTS, strand));
            }
            const curve = new THREE.CatmullRomCurve3(pts);
            const tubeGeo = new THREE.TubeGeometry(curve, STRAND_POINTS, 0.06, 5, false); // 5 radial segments
            const tubeMat = new THREE.MeshStandardMaterial({
                color: strand === 0 ? 0x3b82f6 : 0xa855f7,
                emissive: strand === 0 ? 0x1d4ed8 : 0x7c3aed,
                emissiveIntensity: 0.5,
                roughness: 0.2,
                metalness: 0.85,
                transparent: true,
                opacity: 0.8,
            });
            scene.add(new THREE.Mesh(tubeGeo, tubeMat));
        }

        // ── Rungs (bars connecting the two strands) ───────────────────────────────
        const RUNG_COUNT = 14; // reduced from 24
        const rungColor = new THREE.Color(0x06b6d4);
        for (let i = 0; i < RUNG_COUNT; i++) {
            const t = i / RUNG_COUNT;
            const a = helixPos(t, 0);
            const b = helixPos(t, 1);
            const dir = new THREE.Vector3().subVectors(b, a);
            const len = dir.length();
            const rungGeo = new THREE.CylinderGeometry(0.025, 0.025, len, 4);
            const rungMat = new THREE.MeshStandardMaterial({
                color: rungColor, emissive: rungColor, emissiveIntensity: 0.4,
                roughness: 0.3, metalness: 0.8, transparent: true, opacity: 0.55,
            });
            const rung = new THREE.Mesh(rungGeo, rungMat);
            const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
            rung.position.copy(mid);
            rung.quaternion.setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
                dir.clone().normalize(),
            );
            scene.add(rung);
        }

        // ── Milestone beads along strand 0 ───────────────────────────────────────
        const milestones = [
            { label: 'HTML & CSS', color: new THREE.Color(0xf97316) },
            { label: 'JavaScript', color: new THREE.Color(0xf59e0b) },
            { label: 'React / Vue', color: new THREE.Color(0x06b6d4) },
            { label: 'Node.js', color: new THREE.Color(0x22c55e) },
            { label: 'Databases', color: new THREE.Color(0x8b5cf6) },
            { label: 'Cloud & DevOps', color: new THREE.Color(0xe879f9) },
            { label: 'AI / ML', color: new THREE.Color(0x3b82f6) },
        ];

        const beads: HelixBead[] = [];

        function makeLabelSprite(label: string, color: THREE.Color): THREE.Sprite {
            const colorHex = `#${color.getHexString()}`;
            const c = document.createElement('canvas');
            c.width = 256; c.height = 90;
            const ctx = c.getContext('2d')!;
            ctx.clearRect(0, 0, 256, 90);
            ctx.fillStyle = 'rgba(2,6,23,0.82)';
            ctx.beginPath();
            ctx.roundRect(4, 14, 248, 62, 14);
            ctx.fill();
            ctx.strokeStyle = colorHex;
            ctx.lineWidth = 2;
            ctx.shadowColor = colorHex;
            ctx.shadowBlur = 10;
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.fillStyle = colorHex;
            ctx.font = 'bold 22px Inter, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, 128, 45);
            const tex = new THREE.CanvasTexture(c);
            const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
            const sp = new THREE.Sprite(mat);
            sp.scale.set(2.2, 0.78, 1);
            return sp;
        }

        milestones.forEach((ms, i) => {
            const t = (i + 0.5) / milestones.length;
            const pos = helixPos(t, 0);

            const geo = new THREE.SphereGeometry(0.28, 12, 12);
            const mat = new THREE.MeshStandardMaterial({
                color: ms.color, emissive: ms.color, emissiveIntensity: 0.65,
                roughness: 0.12, metalness: 0.9,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.copy(pos);
            scene.add(mesh);

            const ringGeo = new THREE.TorusGeometry(0.38, 0.03, 8, 48);
            const ringMat = new THREE.MeshBasicMaterial({ color: ms.color, transparent: true, opacity: 0.45 });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(pos);
            ring.rotation.x = Math.PI / 2;
            scene.add(ring);

            const sprite = makeLabelSprite(ms.label, ms.color);
            sprite.position.set(pos.x + 1.0, pos.y + 0.55, pos.z);
            scene.add(sprite);

            beads.push({ mesh, ring, sprite, t, label: ms.label, color: ms.color, pulsePhase: Math.random() * Math.PI * 2 });
        });

        // ── Background star particles ─────────────────────────────────────────────
        const starCount = 80; // reduced from 180
        const starPos = new Float32Array(starCount * 3);
        const starVel: THREE.Vector3[] = [];
        for (let i = 0; i < starCount; i++) {
            starPos[i * 3] = (Math.random() - 0.5) * 20;
            starPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
            starPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
            starVel.push(new THREE.Vector3((Math.random() - 0.5) * 0.007, (Math.random() - 0.5) * 0.006, 0));
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
            color: 0x60a5fa, size: 0.07, transparent: true, opacity: 0.7,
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

        // ── Animation loop (capped at 30 fps) ────────────────────────────────────
        let animId = 0;
        let isVisible = true;
        const clock = new THREE.Clock();
        const FPS_INTERVAL = 1000 / 30;
        let lastFrameTime = 0;

        const observer = new IntersectionObserver(
            (entries) => { isVisible = entries[0].isIntersecting; },
            { threshold: 0.01 }
        );
        observer.observe(mount);

        let frameSkip = 0;
        const animate = (timestamp: number) => {
            animId = requestAnimationFrame(animate);
            if (!isVisible) return;

            const elapsed = timestamp - lastFrameTime;
            if (elapsed < FPS_INTERVAL) return;
            lastFrameTime = timestamp - (elapsed % FPS_INTERVAL);

            const t = clock.getElapsedTime();
            frameSkip = (frameSkip + 1) % 2;

            scene.rotation.y = t * 0.12;

            camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.02;
            camera.position.y += (mouse.y * 0.6 - camera.position.y) * 0.02;
            camera.lookAt(0, 0, 0);

            // Expensive updates every other frame
            if (frameSkip === 0) {
                pl1.intensity = 5 + Math.sin(t * 1.3) * 1.5;
                pl2.intensity = 4 + Math.cos(t * 1.1) * 1.2;

                beads.forEach((bead) => {
                    const ei = 0.55 + Math.sin(t * 2 + bead.pulsePhase) * 0.25;
                    (bead.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = ei;
                    bead.ring.scale.setScalar(1 + Math.sin(t * 3 + bead.pulsePhase) * 0.2);
                });

                const sa = starGeo.attributes.position.array as Float32Array;
                for (let i = 0; i < starCount; i++) {
                    sa[i * 3] += starVel[i].x;
                    sa[i * 3 + 1] += starVel[i].y;
                    if (Math.abs(sa[i * 3]) > 10) starVel[i].x *= -1;
                    if (Math.abs(sa[i * 3 + 1]) > 7) starVel[i].y *= -1;
                }
                starGeo.attributes.position.needsUpdate = true;
            }

            renderer.render(scene, camera);
        };
        animate(0);

        return () => {
            cancelAnimationFrame(animId);
            observer.disconnect();
            mount.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={mountRef} className={`w-full h-full ${className}`} style={{ cursor: 'crosshair', touchAction: 'pan-y' }} />;
}
