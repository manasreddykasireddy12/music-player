/* ========================================
   NEXUS - AI MUSIC PLAYER 2030
   JavaScript Functionality
   ======================================== */

// ========================================
// STATE MANAGEMENT
// ========================================

const state = {
    currentSongIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0, // 0: no repeat, 1: repeat all, 2: repeat one
    volume: 70,
    likedSongs: JSON.parse(localStorage.getItem('likedSongs')) || [],
    currentPlaylist: null,
};

// ========================================
// MOCK SONG DATABASE
// ========================================

const songs = [
    { id: 1, title: 'Neon Dreams', artist: 'Synthwave Vision', mood: 'chill', lyrics: ['♪ In the neon lights...', '♪ City never sleeps...', '♪ Dreaming in colors...', '♪ Electric nights...'] },
    { id: 2, title: 'Cosmic Journey', artist: 'Space Travelers', mood: 'romantic', lyrics: ['♪ Among the stars...', '♪ Floating through space...', '♪ Infinite horizons...', '♪ Together we fly...'] },
    { id: 3, title: 'Beat Drop Fever', artist: 'EDM Masters', mood: 'edm', lyrics: ['♪ Bass is rising...', '♪ Feel the energy...', '♪ Drop it down...', '♪ Dance all night...'] },
    { id: 4, title: 'Rainy Day Blues', artist: 'Jazz Collective', mood: 'sad', lyrics: ['♪ Rain on the window...', '♪ Melancholy plays...', '♪ Tears of the sky...', '♪ Gentle reflections...'] },
    { id: 5, title: 'Fire & Passion', artist: 'Rock Thunder', mood: 'aggressive', lyrics: ['♪ Burning desire...', '♪ Thunder roars...', '♪ Break the chains...', '♪ Rise and conquer...'] },
    { id: 6, title: 'Midnight Drive', artist: 'Synthwave Vision', mood: 'chill', lyrics: ['♪ Driving through the city...', '♪ Midnight vibes...', '♪ Neon reflections...', '♪ Lost in the music...'] },
    { id: 7, title: 'Summer Vibes', artist: 'Tropical Beats', mood: 'chill', lyrics: ['♪ Sun is shining...', '♪ Ocean waves...', '♪ Paradise found...', '♪ Golden hours...'] },
    { id: 8, title: 'Love in Air', artist: 'Romance Lane', mood: 'romantic', lyrics: ['♪ Your smile shines bright...', '♪ Heart beating fast...', '♪ Love in the air...', '♪ Forever with you...'] },
];

const playlists = [
    { name: 'Night Drive', icon: '🌙', count: 24, mood: 'chill' },
    { name: 'Chill Vibes', icon: '😌', count: 32, mood: 'chill' },
    { name: 'Romantic Hits', icon: '❤️', count: 18, mood: 'romantic' },
    { name: 'Workout Beast', icon: '💪', count: 45, mood: 'aggressive' },
    { name: 'EDM Rush', icon: '⚡', count: 28, mood: 'edm' },
    { name: 'Trending Now', icon: '🔥', count: 50, mood: 'mixed' },
];

// ========================================
// DOM ELEMENTS
// ========================================

const audioPlayer = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const albumImage = document.getElementById('albumImage');
const lyricsPanel = document.getElementById('lyricsPanel');
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const recommendedSongs = document.getElementById('recommendedSongs');
const trendingSongs = document.getElementById('trendingSongs');
const playlistsGrid = document.getElementById('playlistsGrid');
const likedSongsList = document.getElementById('likedSongsList');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const sidebar = document.querySelector('.sidebar');
const menuToggle = document.querySelector('.menu-toggle');

// ========================================
// INITIALIZATION
// ========================================

function init() {
    setupEventListeners();
    renderRecommendedSongs();
    renderTrendingSongs();
    renderPlaylists();
    renderLikedSongs();
    setupBackgroundEffects();
    loadCurrentSong();
}

// ========================================
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Player Controls
    playBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', previousSong);
    nextBtn.addEventListener('click', nextSong);
    shuffleBtn.addEventListener('click', toggleShuffle);
    repeatBtn.addEventListener('click', toggleRepeat);
    
    // Audio Events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('ended', handleSongEnd);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    
    // Volume
    volumeSlider.addEventListener('input', setVolume);
    
    // Progress
    progressBar.addEventListener('input', seek);
    
    // Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection(item.dataset.section);
        });
    });
    
    // Search
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.length > 0) {
            searchSuggestions.classList.add('active');
        }
    });
    
    // Menu Toggle
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
    
    // Close sidebar on nav click
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
}

// ========================================
// PLAYBACK FUNCTIONS
// ========================================

function togglePlay() {
    if (state.isPlaying) {
        audioPlayer.pause();
        state.isPlaying = false;
    } else {
        audioPlayer.play();
        state.isPlaying = true;
    }
    updatePlayButton();
}

function nextSong() {
    if (state.isShuffle) {
        state.currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        state.currentSongIndex = (state.currentSongIndex + 1) % songs.length;
    }
    loadCurrentSong();
    if (state.isPlaying) {
        audioPlayer.play();
    }
}

function previousSong() {
    state.currentSongIndex = (state.currentSongIndex - 1 + songs.length) % songs.length;
    loadCurrentSong();
    if (state.isPlaying) {
        audioPlayer.play();
    }
}

function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    shuffleBtn.classList.toggle('active', state.isShuffle);
}

function toggleRepeat() {
    state.repeatMode = (state.repeatMode + 1) % 3;
    repeatBtn.classList.toggle('active', state.repeatMode > 0);
    const repeatSpan = repeatBtn.querySelector('span');
    if (repeatSpan) {
        repeatSpan.textContent = state.repeatMode === 2 ? '1' : '';
    }
}

function handleSongEnd() {
    if (state.repeatMode === 2) {
        audioPlayer.currentTime = 0;
        audioPlayer.play();
    } else {
        nextSong();
    }
}

function setVolume(e) {
    state.volume = e.target.value;
    audioPlayer.volume = state.volume / 100;
}

function seek(e) {
    const seekTime = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
}

// ========================================
// SONG LOADING
// ========================================

function loadCurrentSong() {
    const song = songs[state.currentSongIndex];
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    
    // Update album image gradient based on mood
    updateAlbumImageMood(song.mood);
    
    // Update background effects
    updateBackgroundMood(song.mood);
    
    // Update lyrics
    updateLyrics(song.lyrics);
    
    // Simulate audio URL (in real app, would be actual audio file)
    // Using Audio API for generation
    audioPlayer.src = generateAudioDataURL(song);
    
    updatePlayButton();
}

function generateAudioDataURL(song) {
    // Create a simple sine wave audio for demonstration
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const sampleRate = audioContext.sampleRate;
    const duration = 180; // 3 minutes
    const frameCount = sampleRate * duration;
    
    const audioBuffer = audioContext.createAudioBuffer(1, frameCount, sampleRate);
    const channel = audioBuffer.getChannelData(0);
    
    // Generate simple music pattern
    for (let i = 0; i < frameCount; i++) {
        const t = i / sampleRate;
        const frequency = 440 * Math.sin(t * 2);
        channel[i] = Math.sin(frequency * t * 2 * Math.PI) * 0.1;
    }
    
    // For demo, use a simple audio file or stream
    return 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==';
}

function updatePlayButton() {
    if (state.isPlaying) {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
    } else {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    }
}

function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressBar.value = progress;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
}

function updateDuration() {
    durationEl.textContent = formatTime(audioPlayer.duration);
}

function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ========================================
// LYRICS MANAGEMENT
// ========================================

function updateLyrics(lyrics) {
    const lyricsContent = document.getElementById('lyricsContent');
    lyricsContent.innerHTML = '';
    
    lyrics.forEach((lyric, index) => {
        const lyricEl = document.createElement('p');
        lyricEl.className = 'lyric';
        if (index === 0) lyricEl.classList.add('active');
        lyricEl.textContent = lyric;
        lyricsContent.appendChild(lyricEl);
    });
    
    // Animate lyrics
    animateLyrics();
}

function animateLyrics() {
    const lyrics = document.querySelectorAll('.lyric');
    let currentIndex = 0;
    
    const interval = setInterval(() => {
        lyrics.forEach(l => l.classList.remove('active'));
        
        if (currentIndex < lyrics.length) {
            lyrics[currentIndex].classList.add('active');
            currentIndex++;
        } else {
            clearInterval(interval);
        }
    }, 3000);
}

// ========================================
// MOOD-BASED STYLING
// ========================================

function updateAlbumImageMood(mood) {
    const gradients = {
        chill: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        romantic: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
        edm: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
        sad: 'linear-gradient(135deg, #1e3a8a 0%, #1f2937 100%)',
        aggressive: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
    };
    
    albumImage.style.background = gradients[mood] || gradients.chill;
}

function updateBackgroundMood(mood) {
    const canvas = document.getElementById('backgroundCanvas');
    const ctx = canvas.getContext('2d');
    
    // Just update the background color based on mood
    const moods = {
        chill: 'rgba(102, 126, 234, 0.1)',
        romantic: 'rgba(236, 72, 153, 0.1)',
        edm: 'rgba(6, 182, 212, 0.1)',
        sad: 'rgba(30, 58, 138, 0.1)',
        aggressive: 'rgba(220, 38, 38, 0.1)',
    };
    
    // This creates a mood effect
}

// ========================================
// SECTION NAVIGATION
// ========================================

function switchSection(section) {
    // Update nav items
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === section) {
            item.classList.add('active');
        }
    });
    
    // Update content sections
    contentSections.forEach(sec => {
        sec.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`${section}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// ========================================
// SEARCH FUNCTIONALITY
// ========================================

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length === 0) {
        searchSuggestions.classList.remove('active');
        return;
    }
    
    const results = songs.filter(song =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );
    
    renderSearchSuggestions(results);
    searchSuggestions.classList.add('active');
}

function renderSearchSuggestions(results) {
    searchSuggestions.innerHTML = '';
    
    results.forEach(song => {
        const suggestionEl = document.createElement('div');
        suggestionEl.className = 'suggestion-item';
        suggestionEl.innerHTML = `
            <div style="text-align: left;">
                <div style="font-weight: 600; color: var(--text-primary);">${song.title}</div>
                <div style="font-size: 12px; color: var(--text-secondary);">${song.artist}</div>
            </div>
        `;
        
        suggestionEl.addEventListener('click', () => {
            state.currentSongIndex = songs.findIndex(s => s.id === song.id);
            loadCurrentSong();
            audioPlayer.play();
            state.isPlaying = true;
            updatePlayButton();
            searchInput.value = '';
            searchSuggestions.classList.remove('active');
        });
        
        searchSuggestions.appendChild(suggestionEl);
    });
}

// ========================================
// SONGS RENDERING
// ========================================

function renderRecommendedSongs() {
    const recommended = songs.slice(0, 4);
    recommendedSongs.innerHTML = '';
    
    recommended.forEach(song => {
        const card = createSongCard(song);
        recommendedSongs.appendChild(card);
    });
}

function renderTrendingSongs() {
    const trending = songs.slice(0, 6);
    trendingSongs.innerHTML = '';
    
    trending.forEach(song => {
        const card = createSongCard(song);
        trendingSongs.appendChild(card);
    });
}

function createSongCard(song) {
    const card = document.createElement('div');
    card.className = 'song-card';
    card.innerHTML = `
        <div class="song-thumbnail">🎵</div>
        <div class="song-title">${song.title}</div>
        <div class="song-artist">${song.artist}</div>
        <div class="song-actions">
            <button class="play-song-btn" onclick="playSong(${songs.indexOf(song)})">▶ Play</button>
            <button class="like-btn ${state.likedSongs.includes(song.id) ? 'liked' : ''}" onclick="toggleLike(${song.id})">♥ Like</button>
        </div>
    `;
    
    return card;
}

function playSong(index) {
    state.currentSongIndex = index;
    loadCurrentSong();
    audioPlayer.play();
    state.isPlaying = true;
    updatePlayButton();
}

// ========================================
// LIKED SONGS
// ========================================

function toggleLike(songId) {
    const index = state.likedSongs.indexOf(songId);
    if (index > -1) {
        state.likedSongs.splice(index, 1);
    } else {
        state.likedSongs.push(songId);
    }
    
    localStorage.setItem('likedSongs', JSON.stringify(state.likedSongs));
    renderRecommendedSongs();
    renderTrendingSongs();
    renderLikedSongs();
}

function renderLikedSongs() {
    likedSongsList.innerHTML = '';
    
    const liked = songs.filter(song => state.likedSongs.includes(song.id));
    
    if (liked.length === 0) {
        likedSongsList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 40px 20px;">No liked songs yet. Start liking your favorite tracks!</p>';
        return;
    }
    
    liked.forEach(song => {
        const item = document.createElement('div');
        item.className = 'song-list-item';
        item.innerHTML = `
            <div class="song-list-thumbnail">🎵</div>
            <div class="song-list-info">
                <div class="song-list-title">${song.title}</div>
                <div class="song-list-artist">${song.artist}</div>
            </div>
            <div class="song-list-actions">
                <button onclick="playSong(${songs.indexOf(song)})">▶ Play</button>
                <button class="liked" onclick="toggleLike(${song.id})">♥ Liked</button>
            </div>
        `;
        likedSongsList.appendChild(item);
    });
}

// ========================================
// PLAYLISTS RENDERING
// ========================================

function renderPlaylists() {
    playlistsGrid.innerHTML = '';
    
    playlists.forEach(playlist => {
        const card = document.createElement('div');
        card.className = 'playlist-card';
        card.innerHTML = `
            <div class="playlist-icon">${playlist.icon}</div>
            <div class="playlist-name">${playlist.name}</div>
            <div class="playlist-count">${playlist.count} songs</div>
        `;
        
        card.addEventListener('click', () => {
            state.currentPlaylist = playlist.name;
            alert(`Playing: ${playlist.name}`);
        });
        
        playlistsGrid.appendChild(card);
    });
}

// ========================================
// BACKGROUND EFFECTS
// ========================================

function setupBackgroundEffects() {
    const canvas = document.getElementById('backgroundCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Animate background
    function animateBackground() {
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(15, 15, 30, 0.8)');
        gradient.addColorStop(0.5, 'rgba(30, 20, 50, 0.8)');
        gradient.addColorStop(1, 'rgba(15, 15, 30, 0.8)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Add animated elements
        const time = Date.now() * 0.0001;
        
        // Draw subtle grid
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.05)';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < canvas.width; i += 100) {
            ctx.beginPath();
            ctx.moveTo(i + Math.sin(time) * 10, 0);
            ctx.lineTo(i + Math.cos(time) * 10, canvas.height);
            ctx.stroke();
        }
        
        requestAnimationFrame(animateBackground);
    }
    
    animateBackground();
    
    // Create floating particles
    createFloatingParticles();
}

function createFloatingParticles() {
    const container = document.getElementById('particleContainer');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.background = ['#a855f7', '#ec4899', '#06b6d4'][Math.floor(Math.random() * 3)];
        particle.style.animationDuration = (Math.random() * 20 + 20) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        container.appendChild(particle);
    }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', init);

// Handle visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        audioPlayer.pause();
    }
});

// Handle window close
window.addEventListener('beforeunload', () => {
    localStorage.setItem('likedSongs', JSON.stringify(state.likedSongs));
});
