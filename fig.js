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

// ========================================
// SONG DATABASE (REAL AUDIO + IMAGES)
// ========================================

const songs = [

{
id:1,
title:'Blinding Lights',
artist:'The Weeknd',
mood:'edm',
audio:'blinding_lights.mp3',
image:'images/blinding_lights.jpg',
lyrics:[
'♪ I said ooh...',
'♪ I am blinded by the lights...',
'♪ No I cannot sleep...',
'♪ Until I feel your touch...'
]
},

{
id:2,
title:'Shape of You',
artist:'Ed Sheeran',
mood:'romantic',
audio:'Shape of _you.mp3',
image:'images/shape_of_you.jpg',
lyrics:[
'♪ The club is not the best place...',
'♪ Shape of you...',
'♪ We push and pull...',
'♪ Discovering something brand new...'
]
},

{
id:3,
title:'Perfect',
artist:'Ed Sheeran',
mood:'romantic',
audio:'perfect.mp3',
image:'images/perfect.jpg',
lyrics:[
'♪ Dancing in the dark...',
'♪ Barefoot on the grass...',
'♪ Darling you look perfect...',
'♪ Tonight...'
]
},

{
id:4,
title:'Heat Waves',
artist:'Glass Animals',
mood:'chill',
audio:'heat waves.mp3',
image:'images/heat_waves.jpg',
lyrics:[
'♪ Sometimes all I think about...',
'♪ Late nights...',
'♪ Heat waves...',
'♪ Been faking me out...'
]
},

{
id:5,
title:'Until I Found You',
artist:'Stephen Sanchez',
mood:'romantic',
audio:'until i found u .mp3',
image:'images/until_i_found_you.jpg',
lyrics:[
'♪ Heaven...',
'♪ When I held you again...',
'♪ Until I found you...',
'♪ My love...'
]
},

{
id:6,
title:'Starboy',
artist:'The Weeknd',
mood:'edm',
audio:'starboy.mp3',
image:'images/starboy.jpg',
lyrics:[
'♪ Look what you have done...',
'♪ I am a starboy...',
'♪ Every day...',
'♪ New adventure...'
]
},

{
id:7,
title:'Levitating',
artist:'Dua Lipa',
mood:'edm',
audio:'songs/levitating.mp3',
image:'images/levitating.jpg',
lyrics:[
'♪ You want me...',
'♪ I got you...',
'♪ Levitating...',
'♪ Dancing away...'
]
},

{
id:8,
title:'As It Was',
artist:'Harry Styles',
mood:'sad',
audio:'songs/as_it_was.mp3',
image:'images/as_it_was.jpg',
lyrics:[
'♪ In this world...',
'♪ It is not the same...',
'♪ As it was...',
'♪ Holdin me back...'
]
},

{
id:9,
title:'Stay',
artist:'The Kid LAROI',
mood:'chill',
audio:'songs/stay.mp3',
image:'images/stay.jpg',
lyrics:[
'♪ I do the same thing...',
'♪ Stay...',
'♪ I need you...',
'♪ Around me...'
]
},

{
id:10,
title:'Calm Down',
artist:'Rema',
mood:'chill',
audio:'songs/calm_down.mp3',
image:'images/calm_down.jpg',
lyrics:[
'♪ Baby calm down...',
'♪ Girl this your body...',
'♪ Move around...',
'♪ Slowly...'
]
},

{
id:11,
title:'Night Changes',
artist:'One Direction',
mood:'romantic',
audio:'songs/night_changes.mp3',
image:'images/night_changes.jpg',
lyrics:[
'♪ Going out tonight...',
'♪ Changes into something...',
'♪ Beautiful...',
'♪ Night changes...'
]
},

{
id:12,
title:'Believer',
artist:'Imagine Dragons',
mood:'aggressive',
audio:'songs/believer.mp3',
image:'images/believer.jpg',
lyrics:[
'♪ Pain...',
'♪ You made me...',
'♪ Believer...',
'♪ Fly...'
]
},

{
id:13,
title:'Lovely',
artist:'Billie Eilish',
mood:'sad',
audio:'songs/lovely.mp3',
image:'images/lovely.jpg',
lyrics:[
'♪ Is not it lovely...',
'♪ Alone...',
'♪ Heart made of glass...',
'♪ My mind of stone...'
]
},

{
id:14,
title:'Sunflower',
artist:'Post Malone',
mood:'chill',
audio:'songs/sunflower.mp3',
image:'images/sunflower.jpg',
lyrics:[
'♪ You are a sunflower...',
'♪ I think your love...',
'♪ Would be too much...',
'♪ For me...'
]
},

{
id:15,
title:'Golden Hour',
artist:'JVKE',
mood:'romantic',
audio:'songs/golden_hour.mp3',
image:'images/golden_hour.jpg',
lyrics:[
'♪ It was just two lovers...',
'♪ Sitting in the car...',
'♪ Golden hour...',
'♪ Forever...'
]
}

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

function nextSong(){

if(
state.isShuffle
){

state.currentSongIndex=

Math.floor(
Math.random()
*
songs.length
);

}
else{

state.currentSongIndex=

(
state.currentSongIndex
+
1
)

%
songs.length;

}

loadCurrentSong();

audioPlayer.play();

state.isPlaying=true;

updatePlayButton();

}

function previousSong(){

state.currentSongIndex=

(
state.currentSongIndex
-
1
+
songs.length
)

%
songs.length;

loadCurrentSong();

audioPlayer.play();

state.isPlaying=true;

updatePlayButton();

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

function handleSongEnd(){

// repeat one

if(
state.repeatMode===2
){

audioPlayer.currentTime=0;

audioPlayer.play();

return;

}


// repeat playlist

if(
state.repeatMode===1
){

nextSong();

return;

}


// normal

if(
state.currentSongIndex
<
songs.length-1
){

nextSong();

}
else{

state.isPlaying=false;

updatePlayButton();

}

}

function setVolume(e) {
    state.volume = e.target.value;
    audioPlayer.volume = state.volume / 100;
}

function seek(e){

if(
audioPlayer.duration
){

audioPlayer.currentTime=

(
e.target.value
/
100
)

*
audioPlayer.duration;

}

}

// ========================================
// SONG LOADING
// ========================================

function loadCurrentSong() {

const song =
songs[
state.currentSongIndex
];

songTitle.textContent =
song.title;

artistName.textContent =
song.artist;


// REAL IMAGE

albumImage.innerHTML =
`
<img
src="${song.image}"
alt="${song.title}"
style="
width:100%;
height:100%;
object-fit:cover;
border-radius:24px;
display:block;
">
`;


// REAL AUDIO

audioPlayer.pause();

audioPlayer.src =
song.audio;

audioPlayer.load();


// MOOD EFFECTS

updateAlbumImageMood(
song.mood
);

updateBackgroundMood(
song.mood
);


// LYRICS

updateLyrics(
song.lyrics
);


// DURATION

audioPlayer.onloadedmetadata =
()=>{

durationEl.textContent =
formatTime(
audioPlayer.duration
);

};


// RESET BAR

progressBar.value=0;

currentTimeEl.textContent=
"0:00";


updatePlayButton();

}

function updatePlayButton() {
    if (state.isPlaying) {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
    } else {
        playBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    }
}

function updateProgress(){

if(
audioPlayer.duration &&
!isNaN(audioPlayer.duration)
){

const percent=

(
audioPlayer.currentTime
/
audioPlayer.duration
)

*
100;

progressBar.value=
percent;

currentTimeEl.textContent=
formatTime(
audioPlayer.currentTime
);

durationEl.textContent=
formatTime(
audioPlayer.duration
);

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
function playSong(index){

state.currentSongIndex =
index;

loadCurrentSong();

audioPlayer.play();

state.isPlaying =
true;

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