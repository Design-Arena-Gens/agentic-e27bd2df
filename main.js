/* ============================================
   MAIN INITIALIZATION SCRIPT
   ============================================
   
   Handles:
   - Config application
   - Dynamic content updates
   - Color customization
   - Additional effects
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Apply configuration if available
    if (typeof CONFIG !== 'undefined') {
        applyConfig(CONFIG);
    }
    
    // Initialize additional effects
    initEffects();
});

/**
 * Apply configuration to page elements
 */
function applyConfig(config) {
    // Apply site info
    if (config.site) {
        updateSiteInfo(config.site);
    }
    
    // Apply social links
    if (config.social) {
        updateSocialLinks(config.social);
    }
    
    // Apply custom colors
    if (config.colors) {
        applyColors(config.colors);
    }
    
    // Apply effect settings
    if (config.effects) {
        applyEffects(config.effects);
    }
}

/**
 * Update site info (name, title, subtitle)
 */
function updateSiteInfo(info) {
    const titleEl = document.querySelector('.title');
    const subtitleEl = document.querySelector('.subtitle');
    
    if (titleEl && info.name && info.title) {
        titleEl.innerHTML = `${info.name} <span class="divider">|</span> ${info.title}`;
    }
    
    if (subtitleEl && info.subtitle) {
        subtitleEl.textContent = info.subtitle;
    }
    
    // Update page title
    if (info.name && info.title) {
        document.title = `${info.name} | ${info.title}`;
    }
}

/**
 * Update social links
 */
function updateSocialLinks(links) {
    const socialContainer = document.querySelector('.social-icons');
    if (!socialContainer) return;
    
    const linkMap = {
        steam: socialContainer.querySelector('a[aria-label="Steam Profile"]'),
        spotify: socialContainer.querySelector('a[aria-label="Spotify Profile"]'),
        discordProfile: socialContainer.querySelector('a[aria-label="Discord Profile"]'),
        discordServer: socialContainer.querySelector('a[aria-label="Discord Server"]')
    };
    
    Object.entries(links).forEach(([key, url]) => {
        if (linkMap[key] && url) {
            linkMap[key].href = url;
        }
    });
}

/**
 * Apply custom colors via CSS variables
 */
function applyColors(colors) {
    const root = document.documentElement;
    
    if (colors.background) {
        root.style.setProperty('--bg-color', colors.background);
    }
    if (colors.text) {
        root.style.setProperty('--text-color', colors.text);
    }
    if (colors.accent) {
        root.style.setProperty('--accent-color', colors.accent);
    }
    if (colors.glow) {
        root.style.setProperty('--glow-color', colors.glow);
    }
}

/**
 * Apply effect settings
 */
function applyEffects(effects) {
    const root = document.documentElement;
    
    if (effects.fadeInDuration) {
        root.style.setProperty('--fade-duration', `${effects.fadeInDuration}s`);
    }
    if (effects.hoverTransition) {
        root.style.setProperty('--transition-medium', `${effects.hoverTransition}s ease`);
    }
    
    // Logo rotation setting
    if (effects.logoRotation === false) {
        const logo = document.querySelector('.logo-icon');
        if (logo) {
            logo.style.transition = 'filter 0.4s ease';
        }
    }
}

/**
 * Initialize additional visual effects
 */
function initEffects() {
    // Add staggered fade-in to social icons
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach((link, index) => {
        link.style.animationDelay = `${1.5 + (index * 0.15)}s`;
        link.style.opacity = '0';
        link.style.animation = `fadeInUp 0.6s ease forwards ${1.5 + (index * 0.15)}s`;
    });
    
    // Add keyframes for staggered animation
    addKeyframes();
    
    // Subtle parallax effect on mouse move
    initParallax();
}

/**
 * Add custom keyframes to stylesheet
 */
function addKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 0.6;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Initialize subtle parallax effect
 */
function initParallax() {
    const container = document.querySelector('.container');
    if (!container) return;
    
    // Reduced motion preference check
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        // Calculate offset from center (very subtle)
        const xOffset = (clientX - innerWidth / 2) / innerWidth * 10;
        const yOffset = (clientY - innerHeight / 2) / innerHeight * 10;
        
        // Apply subtle transform
        container.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
    
    // Reset on mouse leave
    document.addEventListener('mouseleave', () => {
        container.style.transform = 'translate(0, 0)';
    });
}

/**
 * Utility: Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export utilities for potential external use
window.LandingPageUtils = {
    applyConfig,
    applyColors,
    debounce
};
