/* ============================================
   BACKGROUND MUSIC SYSTEM
   ============================================
   
   Features:
   - Autoplay with user interaction fallback
   - Volume control
   - Mute toggle
   - Playlist support with next track
   - Persistent volume preference
   - Loop support
   ============================================ */

class MusicPlayer {
    constructor() {
        // DOM Elements
        this.audio = document.getElementById('bgMusic');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.nextTrackBtn = document.getElementById('nextTrackBtn');
        
        // State
        this.isPlaying = false;
        this.isMuted = false;
        this.currentTrack = 0;
        this.hasInteracted = false;
        
        // Get config
        this.config = (typeof CONFIG !== 'undefined' && CONFIG.music) 
            ? CONFIG.music 
            : {
                autoplay: true,
                defaultVolume: 30,
                playlist: [],
                startTrack: 0,
                shuffle: false
            };
        
        // Initialize
        this.init();
    }
    
    /**
     * Initialize the music player
     */
    init() {
        // Load saved preferences
        this.loadPreferences();
        
        // Set initial volume
        const savedVolume = localStorage.getItem('musicVolume');
        const volume = savedVolume !== null 
            ? parseInt(savedVolume) 
            : this.config.defaultVolume;
        this.setVolume(volume);
        
        // Set initial track
        this.currentTrack = this.config.startTrack || 0;
        if (this.config.playlist && this.config.playlist.length > 0) {
            this.loadTrack(this.currentTrack);
        }
        
        // Shuffle playlist if enabled
        if (this.config.shuffle && this.config.playlist) {
            this.shufflePlaylist();
        }
        
        // Bind events
        this.bindEvents();
        
        // Try autoplay
        if (this.config.autoplay) {
            this.attemptAutoplay();
        }
    }
    
    /**
     * Bind all event listeners
     */
    bindEvents() {
        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => this.togglePlay());
        
        // Mute button
        this.muteBtn.addEventListener('click', () => this.toggleMute());
        
        // Volume slider
        this.volumeSlider.addEventListener('input', (e) => {
            this.setVolume(e.target.value);
            this.savePreferences();
        });
        
        // Next track button
        this.nextTrackBtn.addEventListener('click', () => this.nextTrack());
        
        // Track ended
        this.audio.addEventListener('ended', () => this.handleTrackEnd());
        
        // First interaction - enable audio
        const enableAudio = () => {
            if (!this.hasInteracted) {
                this.hasInteracted = true;
                if (this.config.autoplay && !this.isPlaying) {
                    this.play();
                }
            }
        };
        
        // Listen for any user interaction
        document.addEventListener('click', enableAudio, { once: true });
        document.addEventListener('keydown', enableAudio, { once: true });
        document.addEventListener('touchstart', enableAudio, { once: true });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }
    
    /**
     * Attempt autoplay (may be blocked by browser)
     */
    attemptAutoplay() {
        const playPromise = this.audio.play();
        
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    this.isPlaying = true;
                    this.hasInteracted = true;
                    this.updatePlayButton();
                })
                .catch((error) => {
                    // Autoplay blocked - wait for user interaction
                    console.log('Autoplay blocked. Waiting for user interaction.');
                    this.isPlaying = false;
                    this.updatePlayButton();
                });
        }
    }
    
    /**
     * Toggle play/pause
     */
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    /**
     * Play audio
     */
    play() {
        this.audio.play()
            .then(() => {
                this.isPlaying = true;
                this.hasInteracted = true;
                this.updatePlayButton();
            })
            .catch((error) => {
                console.error('Error playing audio:', error);
            });
    }
    
    /**
     * Pause audio
     */
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayButton();
    }
    
    /**
     * Update play button appearance
     */
    updatePlayButton() {
        if (this.isPlaying) {
            this.playPauseBtn.classList.add('playing');
        } else {
            this.playPauseBtn.classList.remove('playing');
        }
    }
    
    /**
     * Toggle mute
     */
    toggleMute() {
        this.isMuted = !this.isMuted;
        this.audio.muted = this.isMuted;
        
        if (this.isMuted) {
            this.muteBtn.classList.add('muted');
        } else {
            this.muteBtn.classList.remove('muted');
        }
        
        this.savePreferences();
    }
    
    /**
     * Set volume (0-100)
     */
    setVolume(value) {
        const volume = Math.max(0, Math.min(100, parseInt(value)));
        this.audio.volume = volume / 100;
        this.volumeSlider.value = volume;
        
        // Auto-unmute if volume changed while muted
        if (volume > 0 && this.isMuted) {
            this.isMuted = false;
            this.audio.muted = false;
            this.muteBtn.classList.remove('muted');
        }
    }
    
    /**
     * Load specific track from playlist
     */
    loadTrack(index) {
        if (!this.config.playlist || this.config.playlist.length === 0) return;
        
        // Ensure valid index
        index = ((index % this.config.playlist.length) + this.config.playlist.length) % this.config.playlist.length;
        this.currentTrack = index;
        
        const track = this.config.playlist[index];
        this.audio.src = track.src;
        this.audio.load();
        
        // Resume playing if was playing
        if (this.isPlaying) {
            this.play();
        }
    }
    
    /**
     * Play next track
     */
    nextTrack() {
        if (!this.config.playlist || this.config.playlist.length <= 1) return;
        
        const wasPlaying = this.isPlaying;
        this.currentTrack = (this.currentTrack + 1) % this.config.playlist.length;
        this.loadTrack(this.currentTrack);
        
        if (wasPlaying) {
            this.play();
        }
    }
    
    /**
     * Play previous track
     */
    prevTrack() {
        if (!this.config.playlist || this.config.playlist.length <= 1) return;
        
        const wasPlaying = this.isPlaying;
        this.currentTrack = (this.currentTrack - 1 + this.config.playlist.length) % this.config.playlist.length;
        this.loadTrack(this.currentTrack);
        
        if (wasPlaying) {
            this.play();
        }
    }
    
    /**
     * Handle track ending
     */
    handleTrackEnd() {
        if (this.config.playlist && this.config.playlist.length > 1) {
            // Play next track
            this.nextTrack();
        }
        // If single track or no playlist, loop is handled by audio element
    }
    
    /**
     * Shuffle playlist array
     */
    shufflePlaylist() {
        if (!this.config.playlist) return;
        
        for (let i = this.config.playlist.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.config.playlist[i], this.config.playlist[j]] = 
            [this.config.playlist[j], this.config.playlist[i]];
        }
    }
    
    /**
     * Handle keyboard shortcuts
     */
    handleKeyboard(e) {
        // Don't trigger if user is typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        switch(e.key.toLowerCase()) {
            case ' ':
                e.preventDefault();
                this.togglePlay();
                break;
            case 'm':
                this.toggleMute();
                break;
            case 'n':
            case 'arrowright':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    this.nextTrack();
                }
                break;
            case 'p':
            case 'arrowleft':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    this.prevTrack();
                }
                break;
            case 'arrowup':
                e.preventDefault();
                this.setVolume(parseInt(this.volumeSlider.value) + 10);
                this.savePreferences();
                break;
            case 'arrowdown':
                e.preventDefault();
                this.setVolume(parseInt(this.volumeSlider.value) - 10);
                this.savePreferences();
                break;
        }
    }
    
    /**
     * Save preferences to localStorage
     */
    savePreferences() {
        try {
            localStorage.setItem('musicVolume', this.volumeSlider.value);
            localStorage.setItem('musicMuted', this.isMuted);
        } catch (e) {
            // localStorage might not be available
        }
    }
    
    /**
     * Load preferences from localStorage
     */
    loadPreferences() {
        try {
            const muted = localStorage.getItem('musicMuted');
            if (muted === 'true') {
                this.isMuted = true;
                this.audio.muted = true;
                this.muteBtn.classList.add('muted');
            }
        } catch (e) {
            // localStorage might not be available
        }
    }
}

// Initialize music player when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.musicPlayer = new MusicPlayer();
});
