/* ============================================
   PARTICLE/CONSTELLATION ANIMATION
   ============================================
   
   Canvas-based particle system with:
   - Smooth moving white dots
   - Connecting lines between nearby particles
   - Mouse interaction
   - Responsive canvas sizing
   - Performance optimized
   ============================================ */

class ParticleSystem {
    constructor(canvasId, config) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.config = config;
        
        // Particle storage
        this.particles = [];
        
        // Mouse position
        this.mouse = {
            x: null,
            y: null,
            radius: config.mouseRadius || 150
        };
        
        // Performance tracking
        this.lastTime = 0;
        this.frameInterval = 1000 / (config.targetFPS || 60);
        
        // Initialize
        this.init();
        this.bindEvents();
        this.animate();
    }
    
    /**
     * Initialize canvas and create particles
     */
    init() {
        this.resize();
        this.createParticles();
    }
    
    /**
     * Resize canvas to full window size
     */
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    /**
     * Create initial particle set
     */
    createParticles() {
        this.particles = [];
        const count = this.getParticleCount();
        
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(this.canvas, this.config));
        }
    }
    
    /**
     * Calculate particle count based on screen size
     */
    getParticleCount() {
        const baseCount = this.config.count || 100;
        const screenArea = window.innerWidth * window.innerHeight;
        const baseArea = 1920 * 1080;
        
        // Scale particle count with screen size, but with limits
        const scaleFactor = Math.sqrt(screenArea / baseArea);
        return Math.max(30, Math.min(200, Math.floor(baseCount * scaleFactor)));
    }
    
    /**
     * Bind event listeners
     */
    bindEvents() {
        // Window resize
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });
        
        // Mouse movement
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        // Mouse leave
        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
        
        // Touch support for mobile
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                this.mouse.x = e.touches[0].clientX;
                this.mouse.y = e.touches[0].clientY;
            }
        });
        
        window.addEventListener('touchend', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }
    
    /**
     * Main animation loop
     */
    animate(currentTime = 0) {
        requestAnimationFrame((time) => this.animate(time));
        
        // Frame rate limiting for performance
        const deltaTime = currentTime - this.lastTime;
        if (deltaTime < this.frameInterval) return;
        this.lastTime = currentTime - (deltaTime % this.frameInterval);
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.update(this.mouse, this.config);
            particle.draw(this.ctx);
        });
        
        // Draw connections
        this.drawConnections();
    }
    
    /**
     * Draw lines between nearby particles
     */
    drawConnections() {
        const maxDistance = this.config.connectionDistance || 150;
        const lineOpacity = this.config.lineOpacity || 0.15;
        const lineWidth = this.config.lineWidth || 0.5;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    // Calculate opacity based on distance
                    const opacity = lineOpacity * (1 - distance / maxDistance);
                    
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = lineWidth;
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
        
        // Draw connections to mouse
        if (this.mouse.x !== null && this.mouse.y !== null) {
            this.particles.forEach(particle => {
                const dx = particle.x - this.mouse.x;
                const dy = particle.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.mouse.radius) {
                    const opacity = 0.2 * (1 - distance / this.mouse.radius);
                    
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(this.mouse.x, this.mouse.y);
                    this.ctx.stroke();
                }
            });
        }
    }
}

/**
 * Individual Particle Class
 */
class Particle {
    constructor(canvas, config) {
        this.canvas = canvas;
        this.config = config;
        
        // Position
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        
        // Size
        const minRadius = config.minRadius || 1;
        const maxRadius = config.maxRadius || 2.5;
        this.radius = Math.random() * (maxRadius - minRadius) + minRadius;
        
        // Velocity
        const speed = config.speed || 0.3;
        this.vx = (Math.random() - 0.5) * speed * 2;
        this.vy = (Math.random() - 0.5) * speed * 2;
        
        // Direction change rate
        this.directionChange = config.directionChange || 0.02;
        
        // Opacity variation
        this.baseOpacity = 0.3 + Math.random() * 0.5;
        this.opacity = this.baseOpacity;
        this.opacityDirection = Math.random() > 0.5 ? 1 : -1;
    }
    
    /**
     * Update particle position and properties
     */
    update(mouse, config) {
        // Apply mouse attraction/repulsion
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouse.radius) {
                const force = config.mouseForce || 0.02;
                const angle = Math.atan2(dy, dx);
                const pushFactor = (mouse.radius - distance) / mouse.radius;
                
                this.vx += Math.cos(angle) * force * pushFactor;
                this.vy += Math.sin(angle) * force * pushFactor;
            }
        }
        
        // Subtle random direction changes for organic movement
        if (Math.random() < this.directionChange) {
            const speed = config.speed || 0.3;
            this.vx += (Math.random() - 0.5) * speed * 0.5;
            this.vy += (Math.random() - 0.5) * speed * 0.5;
        }
        
        // Apply velocity limits
        const maxSpeed = (config.speed || 0.3) * 2;
        const currentSpeed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (currentSpeed > maxSpeed) {
            this.vx = (this.vx / currentSpeed) * maxSpeed;
            this.vy = (this.vy / currentSpeed) * maxSpeed;
        }
        
        // Apply damping for smooth movement
        this.vx *= 0.99;
        this.vy *= 0.99;
        
        // Update position
        this.x += this.vx;
        this.y += this.vy;
        
        // Boundary wrapping
        if (this.x < -this.radius) this.x = this.canvas.width + this.radius;
        if (this.x > this.canvas.width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = this.canvas.height + this.radius;
        if (this.y > this.canvas.height + this.radius) this.y = -this.radius;
        
        // Subtle opacity pulsing
        this.opacity += this.opacityDirection * 0.003;
        if (this.opacity > this.baseOpacity + 0.2 || this.opacity < this.baseOpacity - 0.2) {
            this.opacityDirection *= -1;
        }
    }
    
    /**
     * Draw particle on canvas
     */
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
        
        // Add subtle glow effect
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.1})`;
        ctx.fill();
    }
}

// Initialize particle system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Use config if available, otherwise use defaults
    const particleConfig = (typeof CONFIG !== 'undefined' && CONFIG.particles) 
        ? CONFIG.particles 
        : {
            count: 100,
            minRadius: 1,
            maxRadius: 2.5,
            speed: 0.3,
            connectionDistance: 150,
            lineOpacity: 0.15,
            mouseRadius: 150,
            mouseForce: 0.02,
            targetFPS: 60
        };
    
    new ParticleSystem('particleCanvas', particleConfig);
});
