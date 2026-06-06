import React, { useEffect, useRef } from 'react';

export default function ElectricBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, active: false, radius: 180 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Particles array
    const particles = [];
    const sparkLines = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#00e5ff' : Math.random() > 0.3 ? '#ff6600' : '#ffcc00';
        this.alpha = Math.random() * 0.5 + 0.2;
        this.sparkle = Math.random() * 0.05 + 0.01;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce/Wrap boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse attraction
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.vx += (dx / dist) * force * 0.08;
            this.vy += (dy / dist) * force * 0.08;

            // Speed limit
            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed > 2.5) {
              this.vx = (this.vx / speed) * 2.5;
              this.vy = (this.vy / speed) * 2.5;
            }
          }
        }

        // Pulse transparency
        this.alpha += this.sparkle;
        if (this.alpha > 0.8 || this.alpha < 0.1) {
          this.sparkle = -this.sparkle;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        // Add subtle neon glow to the particles themselves
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Create random electric spark lines
    const createLightning = (startX, startY, endX, endY, color) => {
      const steps = 6;
      let currX = startX;
      let currY = startY;
      
      ctx.beginPath();
      ctx.moveTo(currX, currY);
      
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        // Linear interpolation + random displacement
        const targetX = startX + (endX - startX) * t;
        const targetY = startY + (endY - startY) * t;
        
        if (i < steps) {
          currX = targetX + (Math.random() - 0.5) * 15;
          currY = targetY + (Math.random() - 0.5) * 15;
        } else {
          currX = endX;
          currY = endY;
        }
        
        ctx.lineTo(currX, currY);
      }
      
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.random() * 1.5 + 0.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = color;
      ctx.stroke();
    };

    // Click handler to trigger bursts
    const handleMouseClick = (e) => {
      const clickX = e.clientX;
      const clickY = e.clientY;
      
      // Trigger temporary electric discharges to closest particles
      let count = 0;
      particles.forEach(p => {
        const dist = Math.sqrt((p.x - clickX) ** 2 + (p.y - clickY) ** 2);
        if (dist < 250 && count < 8) {
          const color = Math.random() > 0.5 ? '#00e5ff' : '#ff6600';
          sparkLines.push({
            startX: clickX,
            startY: clickY,
            endX: p.x,
            endY: p.y,
            color: color,
            life: 15 // frames
          });
          count++;
        }
      });
    };

    window.addEventListener('click', handleMouseClick);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & update particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Connect particles if they are close
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            // Draw electric connection arc
            ctx.save();
            ctx.globalAlpha = (110 - dist) / 110 * 0.15;
            
            // Neon connection lines - sometimes draw a zig zag lightning line
            if (Math.random() > 0.993) {
              createLightning(particles[i].x, particles[i].y, particles[j].x, particles[j].y, '#00e5ff');
            } else {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = particles[i].color;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
            ctx.restore();
          }
        }
      }

      // Draw custom active click lightning sparks
      for (let i = sparkLines.length - 1; i >= 0; i--) {
        const spark = sparkLines[i];
        ctx.save();
        ctx.globalAlpha = spark.life / 15;
        createLightning(spark.startX, spark.startY, spark.endX, spark.endY, spark.color);
        ctx.restore();
        spark.life--;
        if (spark.life <= 0) {
          sparkLines.splice(i, 1);
        }
      }

      // Attract lines from mouse if active
      if (mouse.active && mouse.x !== null && mouse.y !== null) {
        let linesCount = 0;
        particles.forEach(p => {
          const dist = Math.sqrt((p.x - mouse.x) ** 2 + (p.y - mouse.y) ** 2);
          if (dist < mouse.radius && linesCount < 4) {
            if (Math.random() > 0.96) {
              ctx.save();
              ctx.globalAlpha = (mouse.radius - dist) / mouse.radius * 0.25;
              createLightning(mouse.x, mouse.y, p.x, p.y, '#00e5ff');
              ctx.restore();
              linesCount++;
            }
          }
        });
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleMouseClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="canvas-container fixed inset-0 pointer-events-none select-none"
      style={{ zIndex: 1 }}
    />
  );
}
