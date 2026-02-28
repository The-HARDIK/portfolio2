'use client';
import { useEffect, useRef } from 'react';

const CELL_SIZE = 40;

export default function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const cols = Math.ceil(width / CELL_SIZE);
    const rows = Math.ceil(height / CELL_SIZE);

    const cells: number[][] = Array.from({ length: rows }, () =>
      Array(cols).fill(0)
    );

    const onMouseMove = (e: MouseEvent) => {
      const col = Math.floor(e.clientX / CELL_SIZE);
      const row = Math.floor(e.clientY / CELL_SIZE);
      for (let r = row - 2; r <= row + 2; r++) {
        for (let c = col - 2; c <= col + 2; c++) {
          if (r >= 0 && r < rows && c >= 0 && c < cols) {
            const dist = Math.sqrt((r - row) ** 2 + (c - col) ** 2);
            cells[r][c] = Math.max(cells[r][c], 1 - dist / 3);
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const intensity = cells[r][c];
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.04 + intensity * 0.3})`;
          ctx.lineWidth = 0.5;
          ctx.strokeRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
          if (intensity > 0.01) {
            ctx.fillStyle = `rgba(168, 85, 247, ${intensity * 0.08})`;
            ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            cells[r][c] *= 0.96;
          }
        }
      }
      requestAnimationFrame(draw);
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);
    draw();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}