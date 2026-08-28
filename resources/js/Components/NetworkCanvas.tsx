import { useEffect, useRef } from 'react';

interface Props {
    className?: string;
    /** dark = constellation cyan sur fond sombre (hero) */
    theme?: 'dark' | 'light';
}

/** Réseau de nœuds / étoiles animé — nœuds bien visibles */
export default function NetworkCanvas({ className = '', theme = 'dark' }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId = 0;
        let width = 0;
        let height = 0;
        let t = 0;

        const isMobile = () => window.innerWidth < 768;
        const isDark = theme === 'dark';
        const nodeCount = () => (isMobile() ? 34 : 52);

        type Node = { x: number; y: number; vx: number; vy: number; r: number; phase: number };
        let nodes: Node[] = [];

        /** Atténue le réseau au centre pour laisser le texte respirer */
        const centerFade = (nx: number, ny: number) => {
            const dist = Math.hypot(nx - 0.5, ny - 0.5);
            return 0.28 + Math.min(1, dist * 2.4) * 0.72;
        };

        const rebuildNodes = () => {
            nodes = Array.from({ length: nodeCount() }, () => ({
                x: Math.random(),
                y: Math.random(),
                vx: (Math.random() - 0.5) * (isMobile() ? 0.00085 : 0.0007),
                vy: (Math.random() - 0.5) * (isMobile() ? 0.00085 : 0.0007),
                r: isMobile() ? 3.5 + Math.random() * 3 : 4.5 + Math.random() * 4,
                phase: Math.random() * Math.PI * 2,
            }));
        };

        const resize = () => {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * window.devicePixelRatio;
            canvas.height = height * window.devicePixelRatio;
            ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
            rebuildNodes();
        };

        const draw = () => {
            t += 0.016;
            ctx.clearRect(0, 0, width, height);
            const linkDist = isMobile() ? 150 : 200;

            // Couleurs : cyan clair sur dark, bleu CRICT sur light
            const lineRgb = isDark ? '125, 211, 252' : '30, 95, 200';
            const nodeRgb = isDark ? '56, 189, 248' : '30, 95, 200';
            const glowRgb = isDark ? '34, 211, 238' : '74, 141, 224';

            nodes.forEach((node) => {
                node.x += node.vx;
                node.y += node.vy;
                if (node.x < 0 || node.x > 1) node.vx *= -1;
                if (node.y < 0 || node.y > 1) node.vy *= -1;
            });

            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i];
                    const b = nodes[j];
                    const dx = (a.x - b.x) * width;
                    const dy = (a.y - b.y) * height;
                    const dist = Math.hypot(dx, dy);
                    if (dist < linkDist) {
                        const alpha = 1 - dist / linkDist;
                        const fade =
                            (centerFade(a.x, a.y) + centerFade(b.x, b.y)) * 0.5;
                        ctx.strokeStyle = `rgba(${lineRgb}, ${alpha * fade * (isDark ? 0.38 : 0.35)})`;
                        ctx.lineWidth = isDark ? 1.2 : 1.05;
                        ctx.beginPath();
                        ctx.moveTo(a.x * width, a.y * height);
                        ctx.lineTo(b.x * width, b.y * height);
                        ctx.stroke();
                    }
                }
            }

            nodes.forEach((node) => {
                const px = node.x * width;
                const py = node.y * height;
                const fade = centerFade(node.x, node.y);
                const pulse = 0.78 + 0.22 * Math.sin(t * 2.4 + node.phase);
                const radius = node.r * pulse;

                const glow = ctx.createRadialGradient(px, py, 0, px, py, radius * 5);
                glow.addColorStop(0, `rgba(${glowRgb}, ${isDark ? 0.55 * fade : 0.42 * fade})`);
                glow.addColorStop(0.4, `rgba(${nodeRgb}, ${isDark ? 0.18 * fade : 0.14 * fade})`);
                glow.addColorStop(1, `rgba(${nodeRgb}, 0)`);
                ctx.fillStyle = glow;
                ctx.beginPath();
                ctx.arc(px, py, radius * 5, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = `rgba(${nodeRgb}, ${isDark ? 0.9 * fade : 0.82 * fade})`;
                ctx.beginPath();
                ctx.arc(px, py, radius, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
                ctx.beginPath();
                ctx.arc(px, py, Math.max(1.3, radius * 0.36), 0, Math.PI * 2);
                ctx.fill();
            });

            animationId = requestAnimationFrame(draw);
        };

        resize();
        draw();
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
            aria-hidden
        />
    );
}
