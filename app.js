/* ==========================================================================
   AURA - MUSIC PLAYER CORE ARCHITECTURE & LOGIC
   ========================================================================== */

// --- Tracks Database ---
const tracksDb = [
  {
    id: 1,
    title: "God Mode",
    artist: "Anirudh Ravichander",
    category: "High Energy",
    duration: "3:18",
    cover: "assets/god_mode.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688465/God-Mode-MassTamilan.dev_hrworu.mp3",
    localPath: "God-Mode-MassTamilan.dev.mp3",
    lyrics: [
      "[00:00.00] Aura Stream: God Mode Enabled.",
      "[00:08.00] Unleashing the power, feel the synthetic bass drop.",
      "[00:15.00] Heavy distortion, electronic beats start to rise.",
      "[00:23.00] We're in GOD MODE now, breaking through the atmosphere.",
      "[00:32.00] Unmatched speed, neon lights glowing blind.",
      "[00:41.00] This is the sound of supremacy, crafted for the win.",
      "[00:52.00] Accelerate, escalate, activate!",
      "[01:05.00] Synthesizers screaming in the dark cyberpunk night.",
      "[01:18.00] Keep moving forward, let the adrenaline flow.",
      "[01:30.00] Maximum power output achieved.",
      "[01:45.00] Double the energy, push the limits!",
      "[02:00.00] Bass vibrations shaking the core ground.",
      "[02:18.00] Epic electronic breakdown...",
      "[02:35.00] Rising climax, neon sparks flying.",
      "[02:50.00] GOD MODE: Standing unmatched at the top.",
      "[03:08.00] Fading beats... Aura sequence complete."
    ]
  },
  {
    id: 2,
    title: "Aura 10/10",
    artist: "Jakes Bejoy",
    category: "Trending",
    duration: "1:48",
    cover: "assets/aura.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688465/Aura_10-10_wmexq6.mp3",
    localPath: "Aura 10-10.mp3",
    lyrics: [
      "[00:00.00] Aura 10/10 - Peak Vibe Selected.",
      "[00:06.00] Synthwave grid glowing deep in the cosmos.",
      "[00:12.00] Catchy retro chords kicking in slow.",
      "[00:18.00] Your aura is ten out of ten, perfect frequency.",
      "[00:25.00] Feel the floating synth pad in space.",
      "[00:34.00] Dynamic electronic drums pacing the ride.",
      "[00:43.00] Dreamy stellar vibes, neon starlight.",
      "[00:52.00] Smooth transition, elegant synth tones.",
      "[01:02.00] A perfect 10/10 soundscape.",
      "[01:15.00] Rising echoes in the electric void.",
      "[01:30.00] Chill atmosphere fading out..."
    ]
  },
  {
    id: 3,
    title: "Veera Raja",
    artist: "Santhosh Narayanan",
    category: "High Energy",
    duration: "3:35",
    cover: "assets/verappa.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688469/Verappa---Extended-MassTamilan.dev_umo0qy.mp3",
    localPath: "Verappa---Extended-MassTamilan.dev.mp3",
    lyrics: [
      "[00:00.00] Veera Raja - Royal Extended Version.",
      "[00:10.00] Ancient traditional chants and tribal energy.",
      "[00:22.00] Sudden heavy cinematic brass kicks in.",
      "[00:35.00] Majestic golden crown, high royalty, deep power.",
      "[00:48.00] Feel the rhythmic claps, marching beats.",
      "[01:02.00] Singing the saga of the ultimate warrior king.",
      "[01:20.00] Extended musical percussion symphony.",
      "[01:45.00] Electrifying drum rolls, ethnic strings.",
      "[02:10.00] High energy vocals driving the crowd crazy.",
      "[02:40.00] The legacy of the Veera Raja lives forever.",
      "[03:10.00] Final dramatic clash of symbols and brass."
    ]
  },
  {
    id: 4,
    title: "Raathu Raasan",
    artist: "Ilaiyaraaja / Modern Synth",
    category: "Trending",
    duration: "2:42",
    cover: "assets/raathu_raasan.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688468/Raathu-Raasan-MassTamilan.dev_utyebb.mp3",
    localPath: "Raathu-Raasan-MassTamilan.dev.mp3",
    lyrics: [
      "[00:00.00] Raathu Raasan - Retro Modern Fusion.",
      "[00:08.00] Flute melodies blended with electronic synth pads.",
      "[00:16.00] Retro vibes under the glowing pink neon sun.",
      "[00:24.00] King of the night, driving down the coast.",
      "[00:35.00] Nostalgic vocals layered with modern basslines.",
      "[00:50.00] The perfect midnight highway cruising rhythm.",
      "[01:05.00] Retro synthesizer solo begins...",
      "[01:30.00] Vintage percussion vibes hitting the groove.",
      "[01:55.00] Classic melodies remixed for the modern ear.",
      "[02:20.00] Golden echoes of the midnight night rider."
    ]
  },
  {
    id: 5,
    title: "Raga of Revenge",
    artist: "Sam C.S.",
    category: "High Energy",
    duration: "1:52",
    cover: "assets/raga_revenge.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688468/Raga_of_Revenge_fn9r16.mp3",
    localPath: "Raga of Revenge.mp3",
    lyrics: [
      "[00:00.00] Raga of Revenge - Dramatic Orchestral Theme.",
      "[00:06.00] Haunting violin chords opening the dark scene.",
      "[00:12.00] Sudden heavy orchestral strings and crimson flames.",
      "[00:20.00] Heartbeats pacing, anger rising in the melody.",
      "[00:32.00] Dark cello symphony playing the raga of revenge.",
      "[00:45.00] High drama, cinematic tension at its peak.",
      "[01:00.00] Epic gothic choir blending with heavy beats.",
      "[01:15.00] The violin screams with intense power.",
      "[01:32.00] Crashing final chord... Vengeance fulfilled."
    ]
  },
  {
    id: 6,
    title: "Naanga Naalu Peru",
    artist: "G.V. Prakash Kumar",
    category: "Trending",
    duration: "2:44",
    cover: "assets/naanga_naalu.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688466/Naanga-Naalu-Peru-MassTamilan.dev_htqglo.mp3",
    localPath: "Naanga-Naalu-Peru-MassTamilan.dev.mp3",
    lyrics: [
      "[00:00.00] Naanga Naalu Peru - Urban Street Vibe.",
      "[00:08.00] Hip-hop street beats, graffiti wall vibe.",
      "[00:15.00] Standing together as a gang, four stylized souls.",
      "[00:25.00] Friendship and urban rhythms flowing high.",
      "[00:36.00] Heavy local drums mixing with street acoustic guitar.",
      "[00:52.00] The anthem of loyalty and brotherhood.",
      "[01:10.00] Groovy acoustic breakdown...",
      "[01:35.00] Rap-like speed delivery of local folklore.",
      "[02:00.00] Singing out loud under the city streetlights.",
      "[02:22.00] The naanga naalu peru theme fading out."
    ]
  },
  {
    id: 7,
    title: "Karuppa Kooda Va",
    artist: "Stephen Zechariah",
    category: "Trending",
    duration: "3:25",
    cover: "assets/karuppa.png",
    onlineUrl: "https://res.cloudinary.com/dtusspjkr/video/upload/v1779688466/Karuppa-Kooda-Va-MassTamilan.dev_ykbmql.mp3",
    localPath: "Karuppa-Kooda-Va-MassTamilan.dev.mp3",
    lyrics: [
      "[00:00.00] Karuppa Kooda Va - Enchanted Mystic Vibe.",
      "[00:10.00] Eerie chimes and magical forest echoes.",
      "[00:22.00] Stephen Zechariah's deep soulful voice enters.",
      "[00:38.00] Mystical panther with glowing green eyes in the shadows.",
      "[00:52.00] Beautiful romantic yet mysterious melody.",
      "[01:08.00] Majestic string orchestra backing the vocals.",
      "[01:25.00] High pitch emotional progression.",
      "[01:45.00] Flute melodies dancing like forest spirits.",
      "[02:12.00] Step into the dark magic, feel the aura pull you.",
      "[02:45.00] Epic vocal crescendo...",
      "[03:10.00] Soft wind chimes... Magic fades."
    ]
  }
];

// --- App State ---
let currentTrackIndex = 0;
let isPlaying = false;
let isMuted = false;
let volumeVal = 0.8; // 0.0 to 1.0
let playMode = 'online'; // 'online' (Cloudinary) or 'local' (Local file folder)
let shuffleMode = false;
let repeatMode = 'off'; // 'off', 'all', 'one'
let favoritesList = JSON.parse(localStorage.getItem('aura_favs')) || [];
let activeQueue = [...tracksDb]; // Holds queue
let displayedPlaylist = 'all'; // Current playlist filter
let visualizerAnimFrame = null;
let currentActiveTab = 'home';
let syncLyricsArr = [];

// --- DOM Elements ---
const audio = document.getElementById('audio-engine');
const playPauseBtn = document.getElementById('ctrl-play-pause');
const playIcon = document.getElementById('global-play-icon');
const pauseIcon = document.getElementById('global-pause-icon');
const prevBtn = document.getElementById('ctrl-prev');
const nextBtn = document.getElementById('ctrl-next');
const shuffleBtn = document.getElementById('ctrl-shuffle');
const repeatBtn = document.getElementById('ctrl-repeat');
const repeatBadge = document.getElementById('repeat-indicator-badge');

const progressContainer = document.getElementById('progress-slider-container');
const progressFill = document.getElementById('progress-bar-fill');
const progressHandle = document.getElementById('progress-bar-handle');
const currentTimeLabel = document.getElementById('current-time');
const totalDurationLabel = document.getElementById('total-duration');

const volumeContainer = document.getElementById('volume-slider-container');
const volumeFill = document.getElementById('volume-fill-bar');
const volumeHandle = document.getElementById('volume-handle-circle');
const muteBtn = document.getElementById('btn-mute');
const volIconHigh = document.getElementById('vol-icon-high');
const volIconMuted = document.getElementById('vol-icon-muted');

// Floating elements / Sidebars
const sidebar = document.querySelector('.sidebar');
const rightPanel = document.getElementById('right-panel');
const lyricsScrollBox = document.getElementById('lyrics-scroll-box');
const equalizerContainer = document.getElementById('equalizer-container');
const toastBanner = document.getElementById('toast-banner');

// Header
const sourceToggle = document.getElementById('source-toggle');
const sourceModeVal = document.getElementById('current-source-mode');
const statusBadgeText = document.querySelector('.status-badge');
const globalSearchInput = document.getElementById('global-search-input');
const clearSearchBtn = document.getElementById('clear-search-btn');

// Lists/Tables
const songsTbody = document.getElementById('songs-tbody');
const favoritesTbody = document.getElementById('favorites-tbody');
const queueCurrentPlayingCard = document.getElementById('queue-current-playing-card');
const queueNextList = document.getElementById('queue-next-list');
const favCountDesc = document.getElementById('fav-count-desc');
const searchResultsGrid = document.getElementById('search-results-grid');
const searchResultsCount = document.getElementById('search-results-count');
const searchEmptyState = document.getElementById('search-empty-state');
const tracksListTitle = document.getElementById('tracks-list-title');

// Now Playing displays
const billboard = document.getElementById('billboard-container');
const billboardTitle = document.getElementById('hero-title');
const billboardArtist = document.getElementById('hero-artist');
const billboardBg = document.getElementById('hero-cover-bg');
const billboardPlayBtn = document.getElementById('hero-play-btn');
const billboardFavBtn = document.getElementById('hero-favorite-btn');

const playerArt = document.getElementById('player-current-art');
const playerTitle = document.getElementById('player-current-title');
const playerArtist = document.getElementById('player-current-artist');
const playerHeartBtn = document.getElementById('player-heart-btn');

const visualizerArt = document.getElementById('visualizer-current-art');
const visualizerTitle = document.getElementById('visualizer-current-title');
const visualizerArtist = document.getElementById('visualizer-current-artist');
const sourceBadge = document.getElementById('source-badge');
const miniEqualizer = document.getElementById('mini-equalizer-badge');

// Tabs
const navItems = document.querySelectorAll('.nav-item');
const contentTabPanels = document.querySelectorAll('.content-tab-panel');

// Right panel tabs
const btnTabVisualizer = document.getElementById('btn-tab-visualizer');
const btnTabLyrics = document.getElementById('btn-tab-lyrics');
const rightTabVisualizer = document.getElementById('right-content-visualizer');
const rightTabLyrics = document.getElementById('right-content-lyrics');
const btnToggleLyrics = document.getElementById('btn-toggle-lyrics-panel');
const btnToggleVisualizer = document.getElementById('btn-toggle-visualizer-panel');

// Playlist triggers
const playlistAllBtn = document.getElementById('playlist-all');
const playlistTrendingBtn = document.getElementById('playlist-trending');
const playlistInstrumentalBtn = document.getElementById('playlist-instrumental');
const btnShowAllSongs = document.getElementById('btn-show-all-songs');
const btnShowFavorites = document.getElementById('btn-show-favorites');
const btnClearQueue = document.getElementById('btn-clear-queue');

// --- Initialization ---
function init() {
  // Populate UI Lists
  renderSongsTable();
  renderFavoritesTable();
  renderQueue();
  
  // Load initial track
  loadTrack(currentTrackIndex, false);
  
  // Attach Event Listeners
  setupEventListeners();
  
  // Initial Volume layout
  updateVolumeUI();
}

// --- Track Loading & Engine ---
function loadTrack(index, autoPlay = true) {
  if (index < 0 || index >= tracksDb.length) return;
  currentTrackIndex = index;
  const track = tracksDb[currentTrackIndex];
  
  // Resolve source based on mode
  const audioSrc = playMode === 'online' ? track.onlineUrl : track.localPath;
  audio.src = audioSrc;
  
  // Reset marquee styling in player bar
  playerTitle.classList.remove('marquee-play');
  
  // Update Player bar Displays
  playerArt.src = track.cover;
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  
  // Trigger text scroll marquee if track name is long
  if (track.title.length > 18) {
    playerTitle.classList.add('marquee-play');
  }

  // Update Right Panel Display
  visualizerArt.src = track.cover;
  visualizerTitle.textContent = track.title;
  visualizerArtist.textContent = track.artist;
  sourceBadge.textContent = playMode === 'online' ? 'CDN Stream' : 'Local Hi-Fi';

  // Update Billboard Hero Panel
  billboardTitle.textContent = track.title;
  billboardArtist.textContent = track.artist;
  billboardBg.style.backgroundImage = `url('${track.cover}')`;
  
  // Update Fav status indicators
  updateFavButtonsUI(track.id);
  
  // Update active row highlighted styling in tables
  updateActiveRowHighlight();
  
  // Initialize Synced Lyrics
  parseLyrics(track.lyrics);

  // Sync state
  if (autoPlay) {
    playAudio();
  } else {
    pauseAudio();
  }

  // Load duration from meta or DB fallback
  currentTimeLabel.textContent = "0:00";
  totalDurationLabel.textContent = track.duration;
  progressFill.style.width = "0%";
  progressHandle.style.left = "0%";
  
  // Refresh Queue layout to show active card
  renderQueue();
  
  // Update Cute Vector Modal UI
  if (typeof updateVectorModalUI === 'function') {
    updateVectorModalUI();
  }
}

function playAudio() {
  isPlaying = true;
  audio.play()
    .then(() => {
      // Audio started playing
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'block';
      billboardPlayBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
        </svg> Pause`;
      
      // Start spin animation & active visualizers
      visualizerArt.classList.add('rotating');
      document.body.classList.add('player-active-playing');
      startEqualizerAnimation();
      
      // Update table rows to show dynamic pause icons
      updateActiveRowHighlight();
    })
    .catch(err => {
      console.warn("Autoplay block or loading error: ", err);
      isPlaying = false;
      pauseAudio();
    });
}

function pauseAudio() {
  isPlaying = false;
  audio.pause();
  playIcon.style.display = 'block';
  pauseIcon.style.display = 'none';
  billboardPlayBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="currentColor">
      <polygon points="6 3 20 12 6 21 6 3"/>
    </svg> Play Now`;
  
  visualizerArt.classList.remove('rotating');
  document.body.classList.remove('player-active-playing');
  stopEqualizerAnimation();
  
  // Update table rows to show play icons
  updateActiveRowHighlight();
}

function togglePlay() {
  if (isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function nextTrack() {
  if (shuffleMode) {
    let randomIndex = Math.floor(Math.random() * tracksDb.length);
    while (randomIndex === currentTrackIndex && tracksDb.length > 1) {
      randomIndex = Math.floor(Math.random() * tracksDb.length);
    }
    loadTrack(randomIndex);
  } else {
    let nextIndex = currentTrackIndex + 1;
    if (nextIndex >= tracksDb.length) {
      nextIndex = 0; // Loop back
    }
    loadTrack(nextIndex);
  }
}

function prevTrack() {
  let prevIndex = currentTrackIndex - 1;
  if (prevIndex < 0) {
    prevIndex = tracksDb.length - 1; // Loop back
  }
  loadTrack(prevIndex);
}

// --- Equalizer Animation (Robust CSS Bouncer) ---
const eqBars = document.querySelectorAll('.equalizer-bars-container .bar');
let eqAnimationTimer = null;

function startEqualizerAnimation() {
  if (eqAnimationTimer) clearInterval(eqAnimationTimer);
  
  eqAnimationTimer = setInterval(() => {
    eqBars.forEach((bar, index) => {
      // Simulate frequency visualizer values with random bounds + smoothing
      let multiplier = 20;
      if (index < 5) multiplier = 40;        // Bass bands
      else if (index < 18) multiplier = 75;  // Mids
      else multiplier = 55;                  // Highs
      
      const bounceVal = Math.floor(Math.random() * multiplier) + 8;
      bar.style.height = `${bounceVal}%`;
    });
  }, 100);
}

function stopEqualizerAnimation() {
  if (eqAnimationTimer) {
    clearInterval(eqAnimationTimer);
    eqAnimationTimer = null;
  }
  eqBars.forEach(bar => {
    bar.style.height = '5px'; // reset to low height
  });
}

// --- Audio Progress Updates ---
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const current = audio.currentTime;
    const duration = audio.duration;
    const progressPercent = (current / duration) * 100;
    
    // Update seek bar width & handle left offset
    progressFill.style.width = `${progressPercent}%`;
    progressHandle.style.left = `${progressPercent}%`;
    
    // Display times
    currentTimeLabel.textContent = formatTime(current);
    totalDurationLabel.textContent = formatTime(duration);
    
    // Update Synced lyrics
    updateSyncedLyrics(current);
    
    // Update timing information in active table rows!
    const activeTrack = tracksDb[currentTrackIndex];
    const rowDurHome = document.getElementById(`row-dur-${activeTrack.id}`);
    const rowDurFav = document.getElementById(`fav-dur-${activeTrack.id}`);
    if (rowDurHome) {
      rowDurHome.textContent = `${formatTime(current)} / ${activeTrack.duration}`;
    }
    if (rowDurFav) {
      rowDurFav.textContent = `${formatTime(current)} / ${activeTrack.duration}`;
    }
    
    // Update Vector Modal seek progress if open
    const modalEl = document.getElementById('songs-played-modal');
    if (modalEl && modalEl.classList.contains('show-modal')) {
      document.getElementById('vector-modal-current-time').textContent = formatTime(current);
      const progressPercent = duration ? (current / duration) * 100 : 0;
      document.getElementById('vector-modal-seek-fill').style.width = `${progressPercent}%`;
      document.getElementById('vector-modal-seek-handle').style.left = `${progressPercent}%`;
    }
  }
});

// Auto next song on end
audio.addEventListener('ended', () => {
  if (repeatMode === 'one') {
    audio.currentTime = 0;
    playAudio();
  } else if (repeatMode === 'all') {
    nextTrack();
  } else {
    // Standard playback
    if (currentTrackIndex === tracksDb.length - 1) {
      pauseAudio(); // Last track complete, stop
    } else {
      nextTrack();
    }
  }
});

// Format duration helper (sec to min:sec)
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Progress Bar Seeking click logic
function seekProgress(e) {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  if (duration) {
    audio.currentTime = (clickX / width) * duration;
  }
}

// --- Volume Controller ---
function seekVolume(e) {
  const width = volumeContainer.clientWidth;
  const clickX = e.offsetX;
  let newVol = clickX / width;
  if (newVol < 0) newVol = 0;
  if (newVol > 1) newVol = 1;
  
  volumeVal = newVol;
  audio.volume = volumeVal;
  isMuted = false;
  
  updateVolumeUI();
}

function updateVolumeUI() {
  const volPercent = volumeVal * 100;
  volumeFill.style.width = `${volPercent}%`;
  volumeHandle.style.left = `${volPercent}%`;
  
  if (volumeVal === 0 || isMuted) {
    audio.volume = 0;
    volIconHigh.style.display = 'none';
    volIconMuted.style.display = 'block';
  } else {
    audio.volume = volumeVal;
    volIconHigh.style.display = 'block';
    volIconMuted.style.display = 'none';
  }
}

function toggleMute() {
  isMuted = !isMuted;
  updateVolumeUI();
}

// --- Toggle Audio Sources (Online vs Local) ---
function toggleAudioSource() {
  if (playMode === 'online') {
    playMode = 'local';
    sourceToggle.classList.add('local-selected');
    sourceModeVal.textContent = 'Local Files';
    statusBadgeText.innerHTML = '<span class="dot"></span>Local Hi-Fi Offline';
    statusBadgeText.style.background = 'rgba(0, 240, 255, 0.06)';
    statusBadgeText.style.borderColor = 'rgba(0, 240, 255, 0.2)';
    statusBadgeText.style.color = 'var(--color-cyan)';
    showToast("Switched to Local Folder Audio!");
  } else {
    playMode = 'online';
    sourceToggle.classList.remove('local-selected');
    sourceModeVal.textContent = 'Cloudinary CDN';
    statusBadgeText.innerHTML = '<span class="dot"></span>Online High-Fi Stream';
    statusBadgeText.style.background = 'rgba(0, 255, 136, 0.06)';
    statusBadgeText.style.borderColor = 'rgba(0, 255, 136, 0.2)';
    statusBadgeText.style.color = 'var(--color-accent)';
    showToast("Switched to Cloudinary High-Fi Stream!");
  }
  
  // Reload current playing track on new source
  const currentSeek = audio.currentTime;
  loadTrack(currentTrackIndex, isPlaying);
  
  // Retain progress position
  audio.addEventListener('loadedmetadata', function onLoaded() {
    audio.currentTime = currentSeek;
    audio.removeEventListener('loadedmetadata', onLoaded);
  });
}

// --- Synced Lyrics Parser ---
function parseLyrics(lyricsArray) {
  syncLyricsArr = [];
  if (!lyricsArray || lyricsArray.length === 0) {
    lyricsScrollBox.innerHTML = '<p class="lyric-line active">Instrumentals / Visual Sync Active</p>';
    return;
  }
  
  lyricsScrollBox.innerHTML = '';
  
  lyricsArray.forEach(line => {
    // Regex matches typical tag: [00:08.50]
    const matches = line.match(/\[(\d+):(\d+)\.(\d+)\](.*)/);
    if (matches) {
      const min = parseInt(matches[1]);
      const sec = parseInt(matches[2]);
      const millis = parseInt(matches[3]);
      const text = matches[4].trim();
      
      const absoluteSecs = (min * 60) + sec + (millis / 100);
      syncLyricsArr.push({ time: absoluteSecs, text: text });
      
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.textContent = text;
      lyricsScrollBox.appendChild(p);
    } else {
      // Non-synced lines fallback
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.textContent = line;
      lyricsScrollBox.appendChild(p);
    }
  });
}

function updateSyncedLyrics(currentTime) {
  if (syncLyricsArr.length === 0) return;
  
  // Find current line index matching time
  let activeIndex = -1;
  for (let i = 0; i < syncLyricsArr.length; i++) {
    if (currentTime >= syncLyricsArr[i].time) {
      activeIndex = i;
    } else {
      break;
    }
  }
  
  const pLines = lyricsScrollBox.querySelectorAll('.lyric-line');
  if (pLines.length === 0) return;
  
  pLines.forEach((p, idx) => {
    p.classList.remove('active', 'previous', 'next');
    
    if (idx === activeIndex) {
      p.className = 'lyric-line active';
      // Auto Scroll active lyrics to middle of panel
      p.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (idx < activeIndex) {
      p.className = 'lyric-line previous';
    } else if (idx === activeIndex + 1) {
      p.className = 'lyric-line next';
    } else {
      p.className = 'lyric-line';
    }
  });
}

// --- Playlist & Tables Rendering ---
function renderSongsTable() {
  songsTbody.innerHTML = '';
  
  let tracksToRender = [...tracksDb];
  if (displayedPlaylist === 'trending') {
    tracksToRender = tracksDb.filter(t => t.category === 'Trending');
  } else if (displayedPlaylist === 'instrumental') {
    tracksToRender = tracksDb.filter(t => t.category === 'High Energy');
  }

  tracksToRender.forEach((track, index) => {
    const tr = document.createElement('tr');
    tr.id = `track-row-${track.id}`;
    
    // Check if favorited
    const isFav = favoritesList.includes(track.id);
    
    // Check if active current playing track
    const isCurrent = (track.id === tracksDb[currentTrackIndex].id);
    
    let numCellContent = '';
    if (isCurrent) {
      if (isPlaying) {
        numCellContent = `
          <div class="row-play-wrapper active-playing">
            <span class="row-num-val">${index + 1}</span>
            <button class="row-action-btn pause-action" title="Pause">
              <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            </button>
            <div class="row-equalizer-bars">
              <span></span><span></span><span></span>
            </div>
          </div>
        `;
      } else {
        numCellContent = `
          <div class="row-play-wrapper active-paused">
            <span class="row-num-val">${index + 1}</span>
            <button class="row-action-btn play-action" title="Play">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </button>
          </div>
        `;
      }
    } else {
      numCellContent = `
        <div class="row-play-wrapper">
          <span class="row-num-val">${index + 1}</span>
          <button class="row-action-btn play-action" title="Play">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          </button>
        </div>
      `;
    }
    
    const displayedDuration = isCurrent && isPlaying ? `${formatTime(audio.currentTime)} / ${track.duration}` : track.duration;

    tr.innerHTML = `
      <td class="col-num">${numCellContent}</td>
      <td class="col-title">
        <div class="track-row-title-container">
          <img src="${track.cover}" alt="Art" class="track-row-cover">
          <div class="track-row-text">
            <span class="track-row-name">${track.title}</span>
          </div>
        </div>
      </td>
      <td class="col-artist">${track.artist}</td>
      <td class="col-album">${track.category}</td>
      <td class="col-fav">
        <button class="row-fav-btn ${isFav ? 'active' : ''}" data-id="${track.id}">
          <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
        </button>
      </td>
      <td class="col-dur ${isCurrent && isPlaying ? 'active-dur' : ''}" id="row-dur-${track.id}">${displayedDuration}</td>
    `;
    
    // Play on click wrapper button
    const playBtn = tr.querySelector('.row-action-btn');
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const realIndex = tracksDb.findIndex(t => t.id === track.id);
        if (isCurrent) {
          togglePlay();
        } else {
          loadTrack(realIndex);
        }
      });
    }

    // Click row plays track
    tr.addEventListener('click', (e) => {
      // Don't trigger playback if clicking heart favorite button or row play button directly
      if (e.target.closest('.row-fav-btn') || e.target.closest('.row-action-btn')) return;
      
      const realIndex = tracksDb.findIndex(t => t.id === track.id);
      if (isCurrent) {
        togglePlay();
      } else {
        loadTrack(realIndex);
      }
    });

    songsTbody.appendChild(tr);
  });
  
  // Attach listeners to hearts
  setupHeartEventListeners();
}

function renderFavoritesTable() {
  favoritesTbody.innerHTML = '';
  
  if (favoritesList.length === 0) {
    favoritesTbody.innerHTML = `
      <tr class="empty-fav-row">
        <td colspan="6">No favorites added yet. Tap the heart icons on any song to add them!</td>
      </tr>`;
    favCountDesc.textContent = "0 tracks favorited";
    return;
  }
  
  favCountDesc.textContent = `${favoritesList.length} tracks favorited`;
  
  const favoriteTracks = tracksDb.filter(t => favoritesList.includes(t.id));
  
  favoriteTracks.forEach((track, index) => {
    const tr = document.createElement('tr');
    tr.id = `fav-row-${track.id}`;
    
    // Check if active current playing track
    const isCurrent = (track.id === tracksDb[currentTrackIndex].id);
    
    let numCellContent = '';
    if (isCurrent) {
      if (isPlaying) {
        numCellContent = `
          <div class="row-play-wrapper active-playing">
            <span class="row-num-val">${index + 1}</span>
            <button class="row-action-btn pause-action" title="Pause">
              <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            </button>
            <div class="row-equalizer-bars">
              <span></span><span></span><span></span>
            </div>
          </div>
        `;
      } else {
        numCellContent = `
          <div class="row-play-wrapper active-paused">
            <span class="row-num-val">${index + 1}</span>
            <button class="row-action-btn play-action" title="Play">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </button>
          </div>
        `;
      }
    } else {
      numCellContent = `
        <div class="row-play-wrapper">
          <span class="row-num-val">${index + 1}</span>
          <button class="row-action-btn play-action" title="Play">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          </button>
        </div>
      `;
    }

    const displayedDuration = isCurrent && isPlaying ? `${formatTime(audio.currentTime)} / ${track.duration}` : track.duration;

    tr.innerHTML = `
      <td class="col-num">${numCellContent}</td>
      <td class="col-title">
        <div class="track-row-title-container">
          <img src="${track.cover}" alt="Art" class="track-row-cover">
          <div class="track-row-text">
            <span class="track-row-name">${track.title}</span>
          </div>
        </div>
      </td>
      <td class="col-artist">${track.artist}</td>
      <td class="col-album">${track.category}</td>
      <td class="col-fav">
        <button class="row-fav-btn active" data-id="${track.id}">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
        </button>
      </td>
      <td class="col-dur ${isCurrent && isPlaying ? 'active-dur' : ''}" id="fav-dur-${track.id}">${displayedDuration}</td>
    `;
    
    const playBtn = tr.querySelector('.row-action-btn');
    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const realIndex = tracksDb.findIndex(t => t.id === track.id);
        if (isCurrent) {
          togglePlay();
        } else {
          loadTrack(realIndex);
        }
      });
    }

    tr.addEventListener('click', (e) => {
      if (e.target.closest('.row-fav-btn') || e.target.closest('.row-action-btn')) return;
      const realIndex = tracksDb.findIndex(t => t.id === track.id);
      if (isCurrent) {
        togglePlay();
      } else {
        loadTrack(realIndex);
      }
    });

    favoritesTbody.appendChild(tr);
  });
  
  setupHeartEventListeners();
}

function updateActiveRowHighlight() {
  const currentTrack = tracksDb[currentTrackIndex];
  
  // Highlight and update icons on All Songs table
  const allRows = songsTbody.querySelectorAll('tr');
  allRows.forEach((row, idx) => {
    row.classList.remove('playing-row');
    const isRowActive = (row.id === `track-row-${currentTrack.id}`);
    const colNum = row.querySelector('.col-num');
    
    if (isRowActive) {
      row.classList.add('playing-row');
    }
    
    if (colNum) {
      let numCellContent = '';
      if (isRowActive) {
        if (isPlaying) {
          numCellContent = `
            <div class="row-play-wrapper active-playing">
              <span class="row-num-val">${idx + 1}</span>
              <button class="row-action-btn pause-action" title="Pause">
                <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              </button>
              <div class="row-equalizer-bars">
                <span></span><span></span><span></span>
              </div>
            </div>
          `;
        } else {
          numCellContent = `
            <div class="row-play-wrapper active-paused">
              <span class="row-num-val">${idx + 1}</span>
              <button class="row-action-btn play-action" title="Play">
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
              </button>
            </div>
          `;
        }
      } else {
        numCellContent = `
          <div class="row-play-wrapper">
            <span class="row-num-val">${idx + 1}</span>
            <button class="row-action-btn play-action" title="Play">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </button>
          </div>
        `;
      }
      colNum.innerHTML = numCellContent;
      
      const playBtn = colNum.querySelector('.row-action-btn');
      if (playBtn) {
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const trackId = parseInt(row.id.replace('track-row-', ''));
          const realIndex = tracksDb.findIndex(t => t.id === trackId);
          if (isRowActive) {
            togglePlay();
          } else {
            loadTrack(realIndex);
          }
        });
      }
    }
  });

  // Highlight and update icons on Favorites table
  const favRows = favoritesTbody.querySelectorAll('tr');
  favRows.forEach((row, idx) => {
    row.classList.remove('playing-row');
    const trackId = parseInt(row.id.replace('fav-row-', ''));
    const isRowActive = (trackId === currentTrack.id);
    const colNum = row.querySelector('.col-num');
    
    if (isRowActive) {
      row.classList.add('playing-row');
    }
    
    if (colNum) {
      let numCellContent = '';
      if (isRowActive) {
        if (isPlaying) {
          numCellContent = `
            <div class="row-play-wrapper active-playing">
              <span class="row-num-val">${idx + 1}</span>
              <button class="row-action-btn pause-action" title="Pause">
                <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
              </button>
              <div class="row-equalizer-bars">
                <span></span><span></span><span></span>
              </div>
            </div>
          `;
        } else {
          numCellContent = `
            <div class="row-play-wrapper active-paused">
              <span class="row-num-val">${idx + 1}</span>
              <button class="row-action-btn play-action" title="Play">
                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
              </button>
            </div>
          `;
        }
      } else {
        numCellContent = `
          <div class="row-play-wrapper">
            <span class="row-num-val">${idx + 1}</span>
            <button class="row-action-btn play-action" title="Play">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
            </button>
          </div>
        `;
      }
      colNum.innerHTML = numCellContent;
      
      const playBtn = colNum.querySelector('.row-action-btn');
      if (playBtn) {
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const realIndex = tracksDb.findIndex(t => t.id === trackId);
          if (isRowActive) {
            togglePlay();
          } else {
            loadTrack(realIndex);
          }
        });
      }
    }
  });
}

// --- Active Queue Management ---
function renderQueue() {
  // Update currently playing card
  const currentTrack = tracksDb[currentTrackIndex];
  queueCurrentPlayingCard.innerHTML = `
    <div class="queue-track-item" style="border-color: var(--color-accent); background: rgba(0, 255, 136, 0.04);">
      <div class="queue-track-left">
        <img src="${currentTrack.cover}" alt="Art" class="queue-track-cover">
        <div class="queue-track-details">
          <span class="queue-track-name" style="color: var(--color-accent);">${currentTrack.title}</span>
          <span class="queue-track-artist">${currentTrack.artist}</span>
        </div>
      </div>
      <div class="queue-track-right">
        <span>${currentTrack.duration}</span>
        <div class="mini-equalizer-badge" style="position:static; width:22px; height:22px; background:transparent; border:none;">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  `;

  // Up Next Queue list
  queueNextList.innerHTML = '';
  
  // Slice other tracks as "Up Next" queue
  let nextTracks = [...tracksDb];
  // Filter out currently playing
  nextTracks = nextTracks.filter(t => t.id !== currentTrack.id);
  
  if (nextTracks.length === 0) {
    queueNextList.innerHTML = '<p style="text-align:center; padding:20px; font-style:italic; color:var(--text-muted);">Queue empty.</p>';
    return;
  }
  
  nextTracks.forEach((track) => {
    const div = document.createElement('div');
    div.className = 'queue-track-item';
    div.innerHTML = `
      <div class="queue-track-left">
        <img src="${track.cover}" alt="Art" class="queue-track-cover">
        <div class="queue-track-details">
          <span class="queue-track-name">${track.title}</span>
          <span class="queue-track-artist">${track.artist}</span>
        </div>
      </div>
      <div class="queue-track-right">
        <span>${track.duration}</span>
        <button class="btn-remove-queue" data-id="${track.id}">&times;</button>
      </div>
    `;
    
    // Play on click
    div.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-queue')) return;
      const realIndex = tracksDb.findIndex(t => t.id === track.id);
      loadTrack(realIndex);
    });

    // Remove from queue
    div.querySelector('.btn-remove-queue').addEventListener('click', (e) => {
      e.stopPropagation();
      activeQueue = activeQueue.filter(t => t.id !== track.id);
      showToast(`Removed "${track.title}" from queue!`);
      renderQueue();
    });

    queueNextList.appendChild(div);
  });
}

// --- Favorites Toggles (Local Storage Saved) ---
function toggleFavorite(trackId) {
  trackId = parseInt(trackId);
  const favIndex = favoritesList.indexOf(trackId);
  
  if (favIndex === -1) {
    favoritesList.push(trackId);
    showToast("Added to Favorites!");
  } else {
    favoritesList.splice(favIndex, 1);
    showToast("Removed from Favorites.");
  }
  
  // Save in local storage
  localStorage.setItem('aura_favs', JSON.stringify(favoritesList));
  
  // Re-render
  renderSongsTable();
  renderFavoritesTable();
  
  // Sync now playing icons
  const currentTrack = tracksDb[currentTrackIndex];
  updateFavButtonsUI(currentTrack.id);
}

function updateFavButtonsUI(activeTrackId) {
  const isFav = favoritesList.includes(activeTrackId);
  
  // Update Player bar heart
  if (isFav) {
    playerHeartBtn.classList.add('active');
    billboardFavBtn.classList.add('active');
  } else {
    playerHeartBtn.classList.remove('active');
    billboardFavBtn.classList.remove('active');
  }
}

// --- Dynamic Real-Time Search ---
function handleSearch(query) {
  query = query.toLowerCase().trim();
  
  if (query === '') {
    clearSearchBtn.style.display = 'none';
    searchResultsGrid.innerHTML = '';
    searchEmptyState.style.display = 'flex';
    searchResultsCount.textContent = 'Type in the header search bar above...';
    return;
  }
  
  clearSearchBtn.style.display = 'block';
  searchEmptyState.style.display = 'none';
  searchResultsGrid.innerHTML = '';
  
  const matchedTracks = tracksDb.filter(track => 
    track.title.toLowerCase().includes(query) || 
    track.artist.toLowerCase().includes(query) ||
    track.category.toLowerCase().includes(query)
  );
  
  searchResultsCount.textContent = `Found ${matchedTracks.length} tracks matching "${query}"`;
  
  if (matchedTracks.length === 0) {
    searchResultsGrid.innerHTML = '';
    searchEmptyState.style.display = 'flex';
    searchEmptyState.querySelector('p').textContent = `No results found for "${query}"`;
    return;
  }
  
  matchedTracks.forEach(track => {
    const card = document.createElement('div');
    card.className = 'playlist-card';
    card.innerHTML = `
      <div class="card-image-wrapper">
        <img src="${track.cover}" alt="${track.title}" class="card-img">
        <button class="card-play-hover" title="Play Now">
          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
        </button>
      </div>
      <span class="card-title">${track.title}</span>
      <span class="card-sub">${track.artist}</span>
    `;
    
    card.addEventListener('click', () => {
      const realIndex = tracksDb.findIndex(t => t.id === track.id);
      loadTrack(realIndex);
      // Switch tab to Home to show playback
      switchTab('home');
    });
    
    searchResultsGrid.appendChild(card);
  });
}

// --- Navigation Tabs Switcher ---
function switchTab(tabId) {
  currentActiveTab = tabId;
  
  // Update Navigation menu UI
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-tab') === tabId) {
      item.classList.add('active');
    }
  });

  // Update panels display
  contentTabPanels.forEach(panel => {
    panel.classList.remove('active');
    if (panel.id === `tab-${tabId}`) {
      panel.classList.add('active');
    }
  });
  
  // Special action: scroll to top of main body
  document.querySelector('.main-content').scrollTop = 0;
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  
  // Playback Control clicks
  playPauseBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', prevTrack);
  nextBtn.addEventListener('click', nextTrack);
  
  billboardPlayBtn.addEventListener('click', togglePlay);
  
  // Progress Bar Seek clicks
  progressContainer.addEventListener('click', seekProgress);
  
  // Volume Slider click seeks
  volumeContainer.addEventListener('click', seekVolume);
  muteBtn.addEventListener('click', toggleMute);
  
  // Shuffle Click
  shuffleBtn.addEventListener('click', () => {
    shuffleMode = !shuffleMode;
    if (shuffleMode) {
      shuffleBtn.classList.add('active-control');
      showToast("Shuffle Mode On");
    } else {
      shuffleBtn.classList.remove('active-control');
      showToast("Shuffle Mode Off");
    }
  });
  
  // Repeat Modes toggle
  repeatBtn.addEventListener('click', () => {
    if (repeatMode === 'off') {
      repeatMode = 'all';
      repeatBtn.classList.add('active-control');
      repeatBadge.style.display = 'none';
      showToast("Repeat All Tracks Enabled");
    } else if (repeatMode === 'all') {
      repeatMode = 'one';
      repeatBtn.classList.add('active-control');
      repeatBadge.style.display = 'flex';
      showToast("Repeat Current Track Enabled");
    } else {
      repeatMode = 'off';
      repeatBtn.classList.remove('active-control');
      repeatBadge.style.display = 'none';
      showToast("Repeat Disabled");
    }
  });
  
  // Source switches (Online / Local)
  sourceToggle.addEventListener('click', toggleAudioSource);
  
  // Search input listeners
  globalSearchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    handleSearch(val);
    if (val !== '' && currentActiveTab !== 'search') {
      switchTab('search');
    }
  });
  
  clearSearchBtn.addEventListener('click', () => {
    globalSearchInput.value = '';
    handleSearch('');
    switchTab('home');
  });

  // Favorite button clicks on bottom player and billboard
  playerHeartBtn.addEventListener('click', () => {
    const currentTrack = tracksDb[currentTrackIndex];
    toggleFavorite(currentTrack.id);
  });
  
  billboardFavBtn.addEventListener('click', () => {
    const currentTrack = tracksDb[currentTrackIndex];
    toggleFavorite(currentTrack.id);
  });

  // Tab navigation items
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = item.getAttribute('data-tab');
      switchTab(tabId);
    });
  });

  // Right sidebar visualizer panels toggles
  btnTabVisualizer.addEventListener('click', () => {
    btnTabVisualizer.classList.add('active');
    btnTabLyrics.classList.remove('active');
    rightTabVisualizer.classList.add('active');
    rightTabLyrics.classList.remove('active');
  });

  btnTabLyrics.addEventListener('click', () => {
    btnTabVisualizer.classList.remove('active');
    btnTabLyrics.classList.add('active');
    rightTabVisualizer.classList.remove('active');
    rightTabLyrics.classList.add('active');
  });

  btnToggleLyrics.addEventListener('click', () => {
    // Force open right sidebar lyrics tab
    rightPanel.style.display = 'flex';
    btnTabLyrics.click();
  });

  btnToggleVisualizer.addEventListener('click', () => {
    rightPanel.style.display = 'flex';
    btnTabVisualizer.click();
  });

  // Playlist switching selectors
  playlistAllBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.playlist-item').forEach(p => p.classList.remove('active'));
    playlistAllBtn.classList.add('active');
    displayedPlaylist = 'all';
    tracksListTitle.textContent = "All Tracks";
    renderSongsTable();
    switchTab('home');
  });

  playlistTrendingBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.playlist-item').forEach(p => p.classList.remove('active'));
    playlistTrendingBtn.classList.add('active');
    displayedPlaylist = 'trending';
    tracksListTitle.textContent = "Trending Hits";
    renderSongsTable();
    switchTab('home');
  });

  playlistInstrumentalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.playlist-item').forEach(p => p.classList.remove('active'));
    playlistInstrumentalBtn.classList.add('active');
    displayedPlaylist = 'instrumental';
    tracksListTitle.textContent = "High Energy Instrumental";
    renderSongsTable();
    switchTab('home');
  });

  // Explore grid card play clicks
  document.querySelectorAll('.playlist-card').forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-playlist');
      if (type === 'all') {
        playlistAllBtn.click();
      } else if (type === 'trending') {
        playlistTrendingBtn.click();
      } else if (type === 'instrumental') {
        playlistInstrumentalBtn.click();
      }
      
      // Auto play first song of selection
      loadTrack(0);
    });
  });

  // Action Pills above standard tracks table
  btnShowAllSongs.addEventListener('click', () => {
    btnShowAllSongs.classList.add('active');
    btnShowFavorites.classList.remove('active');
    displayedPlaylist = 'all';
    tracksListTitle.textContent = "All Tracks";
    renderSongsTable();
  });

  btnShowFavorites.addEventListener('click', () => {
    btnShowAllSongs.classList.remove('active');
    btnShowFavorites.classList.add('active');
    switchTab('favorites');
  });

  btnClearQueue.addEventListener('click', () => {
    // Retain only current playing track in queue
    activeQueue = [tracksDb[currentTrackIndex]];
    showToast("Queue cleared!");
    renderQueue();
  });

  // Decorative header arrows go home
  document.getElementById('header-back').addEventListener('click', () => switchTab('home'));
  document.getElementById('header-forward').addEventListener('click', () => switchTab('favorites'));
  
  // Bottom Bar Cover Art clicks opens Cute Vector Modal Mode!
  playerArt.addEventListener('click', openVectorModal);
  
  // Vector Modal Control bindings
  document.getElementById('vector-card-close-btn').addEventListener('click', closeVectorModal);
  document.getElementById('btn-close-vector-modal').addEventListener('click', closeVectorModal);
  
  document.getElementById('vector-modal-play-pause').addEventListener('click', togglePlay);
  document.getElementById('vector-modal-prev').addEventListener('click', prevTrack);
  document.getElementById('vector-modal-next').addEventListener('click', nextTrack);
  
  document.getElementById('vector-modal-heart').addEventListener('click', () => {
    const currentTrack = tracksDb[currentTrackIndex];
    toggleFavorite(currentTrack.id);
    updateVectorModalUI();
  });
  
  // Rating Star click bindings
  document.querySelectorAll('#vector-modal-rating-stars .modal-star').forEach(star => {
    star.addEventListener('click', () => {
      const activeTrack = tracksDb[currentTrackIndex];
      const ratingVal = parseInt(star.getAttribute('data-index'));
      localStorage.setItem(`aura_rate_${activeTrack.id}`, ratingVal);
      showToast(`You rated "${activeTrack.title}" ${ratingVal} Stars!`);
      updateVectorModalUI();
    });
  });

  // Modal Progress Seek clicks
  document.getElementById('vector-modal-seek-track').addEventListener('click', (e) => {
    const track = document.getElementById('vector-modal-seek-track');
    const width = track.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (duration) {
      audio.currentTime = (clickX / width) * duration;
    }
  });
}

function setupHeartEventListeners() {
  document.querySelectorAll('.row-fav-btn').forEach(btn => {
    // Clone and replace to prevent double listener accumulation
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const trackId = newBtn.getAttribute('data-id');
      toggleFavorite(trackId);
    });
  });
}

// --- Pop Up Toast Notifications Banner ---
let toastTimer = null;
function showToast(message) {
  toastBanner.textContent = message;
  toastBanner.classList.add('show-toast');
  
  if (toastTimer) clearTimeout(toastTimer);
  
  toastTimer = setTimeout(() => {
    toastBanner.classList.remove('show-toast');
  }, 2200);
}

// Start Application on Page Load
window.addEventListener('DOMContentLoaded', init);

// --- Cute Vector Modal Engine ---
function openVectorModal() {
  document.getElementById('songs-played-modal').classList.add('show-modal');
  updateVectorModalUI();
}

function closeVectorModal() {
  document.getElementById('songs-played-modal').classList.remove('show-modal');
}

function updateVectorModalUI() {
  const activeTrack = tracksDb[currentTrackIndex];
  
  // Update elements
  document.getElementById('vector-modal-title').textContent = activeTrack.title;
  document.getElementById('vector-modal-artist').textContent = activeTrack.artist;
  document.getElementById('vector-modal-art-image').src = activeTrack.cover;
  
  // Sync Favorited state
  const isFav = favoritesList.includes(activeTrack.id);
  const heartBubble = document.getElementById('vector-modal-heart');
  if (isFav) {
    heartBubble.classList.add('active-fav');
  } else {
    heartBubble.classList.remove('active-fav');
  }
  
  // Sync Play/Pause volumetric button
  const modalPlayIcon = document.getElementById('vector-modal-play-icon');
  const modalPauseIcon = document.getElementById('vector-modal-pause-icon');
  if (isPlaying) {
    modalPlayIcon.style.display = 'none';
    modalPauseIcon.style.display = 'block';
  } else {
    modalPlayIcon.style.display = 'block';
    modalPauseIcon.style.display = 'none';
  }
  
  // Sync Rating stars
  const savedRating = parseInt(localStorage.getItem(`aura_rate_${activeTrack.id}`)) || 0;
  const stars = document.querySelectorAll('#vector-modal-rating-stars .modal-star');
  stars.forEach(star => {
    const idx = parseInt(star.getAttribute('data-index'));
    if (idx <= savedRating) {
      star.classList.add('active-star');
    } else {
      star.classList.remove('active-star');
    }
  });
  
  // Sync dynamic times instantly
  const current = audio.currentTime || 0;
  const duration = audio.duration || 0;
  document.getElementById('vector-modal-current-time').textContent = formatTime(current);
  document.getElementById('vector-modal-total-duration').textContent = duration ? formatTime(duration) : activeTrack.duration;
  
  const progressPercent = duration ? (current / duration) * 100 : 0;
  document.getElementById('vector-modal-seek-fill').style.width = `${progressPercent}%`;
  document.getElementById('vector-modal-seek-handle').style.left = `${progressPercent}%`;
}
