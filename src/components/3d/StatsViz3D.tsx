import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface StatBar {
    mesh: THREE.Mesh;
    glow: THREE.Mesh;
    label: string;
    value: number;
    targetHeight: number;
    currentHeight: number;
    color: number;
    xPos: number;
}

export default function StatsViz3D({ className = '' }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // crisp on HiDPI, capped for perf
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
        camera.position.set(0, 5.0, 12);
        camera.lookAt(0, 2.0, 0);

        // Mouse
        const mouse = new THREE.Vector2(0, 0);
        const onMouseMove = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        };
        mount.addEventListener('mousemove', onMouseMove);

        // Lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.6));
        const dir = new THREE.DirectionalLight(0xffffff, 1.2); dir.position.set(5, 8, 5); scene.add(dir);
        const p1 = new THREE.PointLight(0x3b82f6, 5, 25); p1.position.set(-4, 4, 3); scene.add(p1);
        const p2 = new THREE.PointLight(0x8b5cf6, 4, 25); p2.position.set(4, 4, 3); scene.add(p2);

        // ── Grid floor plane ──────────────────────────────────────────────────
        const gridHelper = new THREE.GridHelper(14, 14, 0x1e3a5f, 0x0f172a);
        gridHelper.position.y = 0;
        scene.add(gridHelper);

        // ── Stat bars ─────────────────────────────────────────────────────────
        const statsData = [
            { label: 'Placement\nRate', value: 94, color: 0x3b82f6 },
            { label: 'Student\nSatisfaction', value: 97, color: 0x8b5cf6 },
            { label: 'Industry\nReady', value: 88, color: 0x06b6d4 },
            { label: 'Live\nProjects', value: 72, color: 0x10b981 },
            { label: 'Mentor\nSessions', value: 85, color: 0xf59e0b },
            { label: 'Career\nSupport', value: 99, color: 0xf97316 },
        ];

        const statBars: StatBar[] = [];
        const BAR_W = 0.7;
        const totalBars = statsData.length;
        const spacing = 1.8;
        const startX = -((totalBars - 1) / 2) * spacing;

        statsData.forEach((sd, i) => {
            const maxH = 4.0;
            const targetH = (sd.value / 100) * maxH;
            const xPos = startX + i * spacing;

            // Bar mesh (starts at height 0, grows)
            const barGeo = new THREE.BoxGeometry(BAR_W, 0.01, BAR_W);
            const barMat = new THREE.MeshStandardMaterial({
                color: sd.color,
                emissive: sd.color,
                emissiveIntensity: 0.5,
                roughness: 0.2,
                metalness: 0.8,
                transparent: true,
                opacity: 0.9,
            });
            const bar = new THREE.Mesh(barGeo, barMat);
            bar.position.set(xPos, 0.005, 0);
            scene.add(bar);

            // Glow top cap
            const glowGeo = new THREE.TorusGeometry(BAR_W * 0.45, 0.05, 8, 32);
            const glowMat = new THREE.MeshBasicMaterial({ color: sd.color, transparent: true, opacity: 0.7 });
            const glow = new THREE.Mesh(glowGeo, glowMat);
            glow.rotation.x = Math.PI / 2;
            glow.position.set(xPos, 0.01, 0);
            scene.add(glow);

            // Label sprite — right-sized canvas + large subtitle font = sharp text
            const CW = 512, CH = 256;
            const lc = document.createElement('canvas');
            lc.width = CW; lc.height = CH;
            const lctx = lc.getContext('2d')!;
            lctx.clearRect(0, 0, CW, CH);
            const colorStr = `#${sd.color.toString(16).padStart(6, '0')}`;
            // Background panel
            lctx.fillStyle = 'rgba(2, 6, 23, 0.95)';
            lctx.beginPath();
            (lctx as any).roundRect(5, 5, CW - 10, CH - 10, 14);
            lctx.fill();
            // Coloured border
            lctx.strokeStyle = colorStr;
            lctx.lineWidth = 3;
            lctx.stroke();
            // Glow ring
            lctx.strokeStyle = `${colorStr}35`;
            lctx.lineWidth = 7;
            lctx.stroke();
            // Percentage — large, sharp, centred in top 55% of card
            lctx.fillStyle = '#ffffff';
            lctx.font = 'bold 92px Inter, system-ui, sans-serif';
            lctx.textAlign = 'center';
            lctx.textBaseline = 'middle';
            lctx.shadowColor = colorStr;
            lctx.shadowBlur = 18;
            lctx.fillText(`${sd.value}%`, CW / 2, 104);
            lctx.shadowBlur = 0;
            // Divider
            lctx.strokeStyle = `${colorStr}55`;
            lctx.lineWidth = 1.5;
            lctx.beginPath();
            lctx.moveTo(28, 152); lctx.lineTo(CW - 28, 152);
            lctx.stroke();
            // Subtitle — BIG font so it stays sharp at any scale
            lctx.fillStyle = '#e2e8f0';
            lctx.font = 'bold 52px Inter, system-ui, sans-serif';
            lctx.textBaseline = 'middle';
            const singleLine = sd.label.replace('\n', ' ');
            lctx.fillText(singleLine, CW / 2, 204);

            const ltex = new THREE.CanvasTexture(lc);
            ltex.minFilter = THREE.LinearMipmapLinearFilter;
            ltex.magFilter = THREE.LinearFilter;
            ltex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            ltex.needsUpdate = true;
            const lsm = new THREE.SpriteMaterial({ map: ltex, transparent: true, depthWrite: false });
            const sprite = new THREE.Sprite(lsm);
            sprite.scale.set(1.6, 0.85, 1);
            sprite.position.set(xPos, 0.3, 0);
            scene.add(sprite);

            statBars.push({ mesh: bar, glow, label: sd.label, value: sd.value, targetHeight: targetH, currentHeight: 0, color: sd.color, xPos });
        });

        // Cache sprite refs (instead of filtering scene.children every frame)
        const barSprites: THREE.Sprite[] = [];
        statsData.forEach((sd) => {
            const xPos2 = startX + statsData.indexOf(sd) * spacing;
            const sprite = scene.children.find(c => c instanceof THREE.Sprite && Math.abs(c.position.x - xPos2) < 0.1) as THREE.Sprite | undefined;
            if (sprite) barSprites.push(sprite);
        });
        // Simpler: just collect all sprites in order they were added
        const allSprites = scene.children.filter(c => c instanceof THREE.Sprite) as THREE.Sprite[];

        // ── Floating data points ───────────────────────────────────────────────
        const wispCount = 30; // reduced from 60
        const wispPos = new Float32Array(wispCount * 3);
        const wispCol = new Float32Array(wispCount * 3);
        const wispPalette = [new THREE.Color(0x3b82f6), new THREE.Color(0x8b5cf6), new THREE.Color(0x06b6d4), new THREE.Color(0x10b981)];
        const wispVel: THREE.Vector3[] = [];
        for (let i = 0; i < wispCount; i++) {
            wispPos[i * 3] = (Math.random() - 0.5) * 12;
            wispPos[i * 3 + 1] = Math.random() * 5 + 0.2;
            wispPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
            const wc = wispPalette[Math.floor(Math.random() * wispPalette.length)];
            wispCol[i * 3] = wc.r; wispCol[i * 3 + 1] = wc.g; wispCol[i * 3 + 2] = wc.b;
            wispVel.push(new THREE.Vector3((Math.random() - 0.5) * 0.015, (Math.random() - 0.5) * 0.01, 0));
        }
        const wispGeo = new THREE.BufferGeometry();
        wispGeo.setAttribute('position', new THREE.BufferAttribute(wispPos, 3));
        wispGeo.setAttribute('color', new THREE.BufferAttribute(wispCol, 3));
        scene.add(new THREE.Points(wispGeo, new THREE.PointsMaterial({
            size: 0.07, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
        })));

        const onResize = () => {
            if (!mount) return;
            camera.aspect = mount.clientWidth / mount.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        window.addEventListener('resize', onResize);

        let animId = 0;
        const clock = new THREE.Clock();

        let frameSkip = 0;
        const animate = () => {
            animId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            frameSkip = (frameSkip + 1) % 2;

            camera.position.x += (mouse.x * 1.0 - camera.position.x) * 0.03;
            camera.position.y += (5.0 + mouse.y * 0.4 - camera.position.y) * 0.03;
            camera.lookAt(0, 2.0, 0);

            if (frameSkip === 0) {
                p1.intensity = 3 + Math.sin(t * 1.5) * 0.8;
                p2.intensity = 2 + Math.cos(t * 1.2) * 0.6;

                statBars.forEach((bar, bi) => {
                    if (bar.currentHeight < bar.targetHeight) {
                        bar.currentHeight = Math.min(bar.currentHeight + 0.035, bar.targetHeight);
                    }
                    const h = Math.max(bar.currentHeight, 0.01);
                    bar.mesh.scale.y = h / 0.01;
                    bar.mesh.position.y = h / 2;

                    (bar.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
                        0.4 + Math.sin(t * 2 + bi * 0.8) * 0.2;

                    bar.glow.position.y = h + 0.04;
                    bar.glow.scale.setScalar(1 + Math.sin(t * 3 + bi) * 0.25);
                    (bar.glow.material as THREE.MeshBasicMaterial).opacity = 0.5 + Math.sin(t * 2.5 + bi) * 0.3;

                    // Use cached sprite refs – no filter() in loop
                    if (allSprites[bi]) allSprites[bi].position.y = h + 1.0;
                });

                const wa = wispGeo.attributes.position.array as Float32Array;
                for (let i = 0; i < wispCount; i++) {
                    wa[i * 3] += wispVel[i].x;
                    wa[i * 3 + 1] += wispVel[i].y;
                    wa[i * 3 + 2] += wispVel[i].z;
                    if (wa[i * 3 + 1] > 5.5) wa[i * 3 + 1] = 0.1;
                    if (wa[i * 3 + 1] < 0) wa[i * 3 + 1] = 5.5;
                    if (Math.abs(wa[i * 3]) > 6) wispVel[i].x *= -1;
                }
                wispGeo.attributes.position.needsUpdate = true;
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
