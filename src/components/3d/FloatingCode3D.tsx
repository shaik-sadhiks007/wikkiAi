import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface CodeBlock {
    sprite: THREE.Sprite;
    vel: THREE.Vector3;
    pos: THREE.Vector3;
    opacity: number;
    scale: number;
}

export default function FloatingCode3D({ className = '' }: { className?: string }) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(1);
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(70, mount.clientWidth / mount.clientHeight, 0.1, 200);
        camera.position.set(0, 0, 12);

        const mouse = new THREE.Vector2(0, 0);
        const onMouseMove = (e: MouseEvent) => {
            const rect = mount.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        };
        mount.addEventListener('mousemove', onMouseMove);

        const snippets = [
            { text: 'const learn = () => {}', color: '#4ade80' },
            { text: 'import React from "react"', color: '#60a5fa' },
            { text: '<Component />', color: '#c084fc' },
            { text: 'npm install skills', color: '#34d399' },
            { text: 'async function fetch()', color: '#f472b6' },
            { text: 'git commit -m "level up"', color: '#fb923c' },
            { text: 'SELECT * FROM skills', color: '#a78bfa' },
            { text: 'docker run app.js', color: '#38bdf8' },
            { text: 'class Developer extends Hero', color: '#fbbf24' },
            { text: 'useEffect(() => {}, [])', color: '#c084fc' },
        ];

        function makeSnippetSprite(text: string, color: string): THREE.Sprite {
            const c = document.createElement('canvas');
            const len = Math.max(text.length * 13 + 24, 200);
            c.width = len; c.height = 52;
            const ctx = c.getContext('2d')!;
            ctx.clearRect(0, 0, len, 52);
            ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
            ctx.beginPath();
            ctx.roundRect(2, 2, len - 4, 48, 10);
            ctx.fill();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = color;
            ctx.font = '16px "Courier New", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text, len / 2, 26);
            const tex = new THREE.CanvasTexture(c);
            const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
            const sp = new THREE.Sprite(mat);
            sp.scale.set((len / 52) * 0.9, 0.9, 1);
            return sp;
        }

        const blocks: CodeBlock[] = [];
        const BLOCK_COUNT = 10;
        for (let i = 0; i < BLOCK_COUNT; i++) {
            const snip = snippets[i % snippets.length];
            const sprite = makeSnippetSprite(snip.text, snip.color);
            const pos = new THREE.Vector3(
                (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 6 - 3,
            );
            sprite.position.copy(pos);
            scene.add(sprite);
            const opacityVal = 0.2 + Math.random() * 0.45;
            (sprite.material as THREE.SpriteMaterial).opacity = opacityVal;
            blocks.push({
                sprite,
                vel: new THREE.Vector3((Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.009, 0),
                pos: pos.clone(), opacity: opacityVal, scale: sprite.scale.x,
            });
        }

        const ORB_COUNT = 5;
        const orbMeshes: THREE.Mesh[] = [];
        const orbColors = [0x3b82f6, 0x8b5cf6, 0x06b6d4, 0x10b981, 0xf59e0b];
        for (let i = 0; i < ORB_COUNT; i++) {
            const geo = new THREE.SphereGeometry(0.15, 8, 8);
            const mat = new THREE.MeshBasicMaterial({ color: orbColors[i], transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending });
            const orb = new THREE.Mesh(geo, mat);
            orb.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 4 - 2);
            scene.add(orb);
            orbMeshes.push(orb);
        }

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

            camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
            camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.02;
            camera.lookAt(0, 0, 0);

            if (frameSkip === 0) {
                blocks.forEach((block, bi) => {
                    block.pos.add(block.vel);
                    if (block.pos.x > 10) block.pos.x = -10;
                    if (block.pos.x < -10) block.pos.x = 10;
                    if (block.pos.y > 7) block.pos.y = -7;
                    if (block.pos.y < -7) block.pos.y = 7;
                    block.sprite.position.copy(block.pos);
                    const targetOp = 0.12 + (Math.sin(t * 0.7 + bi * 0.9) * 0.5 + 0.5) * 0.45;
                    block.opacity += (targetOp - block.opacity) * 0.04;
                    (block.sprite.material as THREE.SpriteMaterial).opacity = block.opacity;
                });

                orbMeshes.forEach((orb, oi) => {
                    const angle = t * (0.2 + oi * 0.07) + oi * (Math.PI * 2 / ORB_COUNT);
                    const r = 3.5 + Math.sin(t * 0.4 + oi) * 2;
                    orb.position.x = Math.cos(angle) * r;
                    orb.position.y = Math.sin(angle * 0.7) * 2.5;
                    (orb.material as THREE.MeshBasicMaterial).opacity = 0.4 + Math.sin(t * 1.2 + oi) * 0.3;
                });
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

    return <div ref={mountRef} className={`w-full h-full ${className}`} style={{ willChange: 'transform' }} />;
}
