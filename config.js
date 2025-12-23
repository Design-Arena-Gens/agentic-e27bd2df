/* ============================================
   CONFIGURATION FILE
   ============================================
   
   Edit this file to customize your landing page.
   All settings are organized by category for
   easy modification.
   ============================================ */

const CONFIG = {
    /* ---------- SITE INFO ---------- */
    site: {
        name: 'cy',                           // Your name/alias
        title: 'developer',                   // Your title/role
        subtitle: 'crafting digital experiences', // Tagline
    },

    /* ---------- SOCIAL LINKS ---------- */
    // Replace with your actual profile URLs
    social: {
        steam: 'https://steamcommunity.com/id/yourprofile',
        spotify: 'https://open.spotify.com/user/yourprofile',
        discordProfile: 'https://discord.com/users/youruserid',
        discordServer: 'https://discord.gg/yourserver',
    },

    /* ---------- PARTICLE ANIMATION ---------- */
    particles: {
        // Particle count (more = denser, but heavier on performance)
        count: 100,                  // Default: 100 (50-200 recommended)
        
        // Particle appearance
        minRadius: 1,                // Minimum dot size
        maxRadius: 2.5,              // Maximum dot size
        color: 'rgba(255, 255, 255, 0.8)', // Particle color
        
        // Movement
        speed: 0.3,                  // Base movement speed (0.1-1.0)
        directionChange: 0.02,       // How often direction changes
        
        // Connection lines
        connectionDistance: 150,      // Max distance for lines (px)
        lineOpacity: 0.15,           // Line opacity (0-1)
        lineWidth: 0.5,              // Line thickness
        
        // Mouse interaction
        mouseRadius: 150,            // Mouse attraction radius
        mouseForce: 0.02,            // Mouse attraction strength
        
        // Performance
        targetFPS: 60,               // Target frame rate
    },

    /* ---------- BACKGROUND MUSIC ---------- */
    music: {
        // Enable/disable autoplay (note: browsers may block this)
        autoplay: true,
        
        // Default volume (0-100)
        defaultVolume: 30,
        
        // Playlist - add your music files here
        // Supports MP3, WAV, OGG formats
        // Can use local files or URLs
        playlist: [
            {
                title: 'Ambient Track 1',
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
            },
            {
                title: 'Ambient Track 2',
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
            },
            {
                title: 'Ambient Track 3',
                src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
            }
        ],
        
        // Start from specific track (0-indexed)
        startTrack: 0,
        
        // Shuffle playlist
        shuffle: false,
    },

    /* ---------- VISUAL EFFECTS ---------- */
    effects: {
        // Glow intensity (affects icons, text, logo)
        glowIntensity: 1.0,          // Multiplier (0.5-2.0)
        
        // Animation speeds
        fadeInDuration: 1.5,         // Initial fade-in (seconds)
        hoverTransition: 0.4,        // Hover effect duration (seconds)
        
        // Logo rotation on hover
        logoRotation: true,
        logoRotationDegrees: 180,
    },

    /* ---------- COLORS (CSS Variables Override) ---------- */
    // Set to null to use defaults from CSS
    colors: {
        background: null,            // e.g., '#000000'
        text: null,                  // e.g., '#ffffff'
        accent: null,                // e.g., 'rgba(255, 255, 255, 0.8)'
        glow: null,                  // e.g., 'rgba(255, 255, 255, 0.4)'
    },
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
