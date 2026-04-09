import React, { useRef, useEffect } from 'react';

const Canvas3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let rotation = 0;

    // Resize canvas to fit container
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 3D rotation matrix functions
    const rotateX = (point, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x,
        y: point.y * cos - point.z * sin,
        z: point.y * sin + point.z * cos,
      };
    };

    const rotateY = (point, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x * cos + point.z * sin,
        y: point.y,
        z: -point.x * sin + point.z * cos,
      };
    };

    const rotateZ = (point, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x * cos - point.y * sin,
        y: point.x * sin + point.y * cos,
        z: point.z,
      };
    };

    // Create 3D cube vertices
    const vertices = [
      { x: -50, y: -50, z: -50 },
      { x: 50, y: -50, z: -50 },
      { x: 50, y: 50, z: -50 },
      { x: -50, y: 50, z: -50 },
      { x: -50, y: -50, z: 50 },
      { x: 50, y: -50, z: 50 },
      { x: 50, y: 50, z: 50 },
      { x: -50, y: 50, z: 50 },
    ];

    // Cube edges
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    const animate = () => {
      rotation += 0.01;

      // Clear canvas
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Transform vertices
      const transformed = vertices.map(v => {
        let point = rotateX(v, rotation);
        point = rotateY(point, rotation);
        point = rotateZ(point, rotation / 2);

        // Perspective projection
        const scale = 600 / (point.z + 300);
        const x2d = canvas.width / 2 + point.x * scale;
        const y2d = canvas.height / 2 + point.y * scale;

        return { x: x2d, y: y2d, z: point.z };
      });

      // Draw edges
      ctx.strokeStyle = 'rgba(255, 102, 0, 0.8)';
      ctx.lineWidth = 3;
      edges.forEach(([start, end]) => {
        ctx.beginPath();
        ctx.moveTo(transformed[start].x, transformed[start].y);
        ctx.lineTo(transformed[end].x, transformed[end].y);
        ctx.stroke();
      });

      // Draw vertices
      transformed.forEach(point => {
        ctx.fillStyle = 'rgba(255, 150, 0, 1)';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ background: 'linear-gradient(135deg, rgba(255,102,0,0.1), rgba(255,0,0,0.1))' }}
    />
  );
};

export default Canvas3D;
