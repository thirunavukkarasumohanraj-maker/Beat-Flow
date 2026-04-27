const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');
const trackTitle = document.querySelector('.track-title');
const trackArtist = document.querySelector('.track-artist');
const playlistEl = document.getElementById('playlist');
const playlistTabsEl = document.getElementById('playlist-tabs');
const createPlaylistBtn = document.getElementById('create-playlist-btn');
const playlistModal = document.getElementById('playlist-modal');
const playlistNameInput = document.getElementById('playlist-name-input');
const savePlaylistBtn = document.getElementById('save-playlist-btn');
const cancelPlaylistBtn = document.getElementById('cancel-playlist-btn');
const searchInput = document.getElementById('search-songs');
const favoritesListEl = document.getElementById('favorites-list');
const playlistActionBtn = document.getElementById('playlist-action-btn');
const playlistPanel = document.querySelector('.sidebar-panel.playlist-panel');
const albumArt = document.getElementById('album-art');
const albumCover = document.querySelector('.album-cover');
const miniArt = document.getElementById('mini-art');
const miniTitle = document.querySelector('.mini-title');
const miniStatus = document.querySelector('.mini-status');
const themeToggleBtn = document.getElementById('theme-toggle-btn');
const playerCard = document.querySelector('.player-card');
const equalizer = document.querySelector('.equalizer');
const loadingOverlay = document.getElementById('loading-overlay');
const shuffleBtn = document.getElementById('shuffle-btn');
const repeatBtn = document.getElementById('repeat-btn');
const volumeSlider = document.getElementById('volume-slider');

audio.preload = 'metadata';

const STORAGE_KEY = 'beatflow-favorites';
const STORAGE_THEME = 'beatflow-theme';
const STORAGE_PLAYLISTS = 'beatflow-playlists';
const DEFAULT_VOLUME = 0.7;
const REPEAT_MODES = ['none', 'all', 'one'];
let playlistCategory = 'all';
let themeMode = 'dark';
let customPlaylists = [];
let activePlaylistId = null;

const tracks = [
  {
    id: 0,
    title: 'Dreams in Motion',
    artist: 'Aurora Sky',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    albumArt: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 1,
    title: 'Sunrise Groove',
    artist: 'Luna Beats',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    albumArt: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Midnight Waves',
    artist: 'Neon Drift',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    albumArt: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'City Lights',
    artist: 'Echo Harbor',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    albumArt: 'https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Velvet Night',
    artist: 'Moonshade',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    albumArt: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'Neon Horizon',
    artist: 'Skyline Pulse',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    albumArt: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    title: 'Golden Hour',
    artist: 'Solar Drift',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    albumArt: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 7,
    title: 'Aurora Pulse',
    artist: 'Crystal Tide',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    albumArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    title: 'Retro Drive',
    artist: 'Pulse Circuit',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    albumArt: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 9,
    title: 'Ocean Breeze',
    artist: 'Tide Harbor',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    albumArt: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 10,
    title: 'Starlight Drive',
    artist: 'Nova Trails',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    albumArt: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 11,
    title: 'Echo Canyon',
    artist: 'Phantom Groove',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    albumArt: 'https://images.unsplash.com/photo-1444628838545-ac4016a54187?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 12,
    title: 'Velvet Sunset',
    artist: 'Crimson Wave',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    albumArt: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 13,
    title: 'Diamond Skies',
    artist: 'Lunar Echo',
    category: 'vibes',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    albumArt: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 14,
    title: 'Waves of Time',
    artist: 'Solar Neo',
    category: 'chill',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    albumArt: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80'
  }
];

let currentTrackIndex = 0;
let isPlaying = false;
let favorites = new Set();
let currentSearchResults = [...tracks];
let shuffleEnabled = false;
let repeatMode = 'none';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60) || 0;
  const secs = Math.floor(seconds % 60) || 0;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getTrackById(trackId) {
  return tracks.find((track) => track.id === Number(trackId));
}

function loadTrack(index) {
  const track = tracks[index];
  if (!track) return;
  showLoading();
  audio.src = track.src;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  albumArt.src = track.albumArt;
  albumArt.alt = `${track.title} album art`;
  updateMiniPlayer(track);
  updateActivePlaylistItem();
  audio.load();
}

function playTrack() {
  audio.play().then(() => {
    isPlaying = true;
    playPauseBtn.textContent = 'Pause';
    playPauseBtn.classList.add('pause');
    updateMiniPlayer(tracks[currentTrackIndex]);
  }).catch((error) => {
    console.error('Playback error:', error);
  });
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.textContent = 'Play';
  playPauseBtn.classList.remove('pause');
  updateMiniPlayer(tracks[currentTrackIndex]);
}

function togglePlayPause() {
  if (isPlaying) pauseTrack(); else playTrack();
}

function prevTrack() {
  currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrackIndex);
  animateSwipe('right');
  if (isPlaying) playTrack();
}

function nextTrack() {
  if (shuffleEnabled) {
    const nextIndex = Math.floor(Math.random() * tracks.length);
    currentTrackIndex = nextIndex;
  } else {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  }
  loadTrack(currentTrackIndex);
  animateSwipe('left');
  if (isPlaying) playTrack();
}

function updateProgress() {
  if (!audio.duration) return;
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progressPercent;
  currentTimeEl.textContent = formatTime(audio.currentTime);
}

function setProgress() {
  if (!audio.duration) return;
  const seekTime = (progressBar.value / 100) * audio.duration;
  audio.currentTime = seekTime;
}

function updateDuration() {
  if (!audio.duration) return;
  totalDurationEl.textContent = formatTime(audio.duration);
}

function setVolume() {
  audio.volume = volumeSlider.value / 100;
}

function cycleRepeatMode() {
  const nextIndex = (REPEAT_MODES.indexOf(repeatMode) + 1) % REPEAT_MODES.length;
  repeatMode = REPEAT_MODES[nextIndex];
  updateRepeatButton();
}

function updateRepeatButton() {
  const label = repeatMode === 'none' ? 'Repeat: Off' : repeatMode === 'one' ? 'Repeat: One' : 'Repeat: All';
  repeatBtn.textContent = label;
  repeatBtn.classList.toggle('active', repeatMode !== 'none');
}

function updateShuffleButton() {
  shuffleBtn.classList.toggle('active', shuffleEnabled);
}

function loadFavorites() {
  const stored = localStorage.getItem(STORAGE_KEY);
  try {
    const parsed = JSON.parse(stored || '[]');
    favorites = new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    favorites = new Set();
  }
}

function loadCustomPlaylists() {
  const stored = localStorage.getItem(STORAGE_PLAYLISTS);
  try {
    const parsed = JSON.parse(stored || '[]');
    customPlaylists = Array.isArray(parsed) ? parsed : [];
  } catch {
    customPlaylists = [];
  }
}

function saveCustomPlaylists() {
  localStorage.setItem(STORAGE_PLAYLISTS, JSON.stringify(customPlaylists));
}

function isTrackInActivePlaylist(trackId) {
  if (activePlaylistId === null) return false;
  const playlist = customPlaylists.find((playlist) => playlist.id === activePlaylistId);
  return playlist ? playlist.songIds.includes(Number(trackId)) : false;
}

function updatePlaylistActionButton() {
  if (!playlistActionBtn) return;
  if (activePlaylistId === null) {
    playlistActionBtn.classList.add('hidden');
    return;
  }

  const activePlaylist = customPlaylists.find((playlist) => playlist.id === activePlaylistId);
  if (!activePlaylist) {
    playlistActionBtn.classList.add('hidden');
    return;
  }

  playlistActionBtn.classList.remove('hidden');
  playlistActionBtn.textContent = isTrackInActivePlaylist(currentTrackIndex)
    ? `Remove from ${activePlaylist.name}`
    : `Add to ${activePlaylist.name}`;
}

function togglePlaylistMembership(trackId) {
  if (activePlaylistId === null) return;
  const playlist = customPlaylists.find((playlist) => playlist.id === activePlaylistId);
  if (!playlist) return;

  const id = Number(trackId);
  if (playlist.songIds.includes(id)) {
    playlist.songIds = playlist.songIds.filter((songId) => songId !== id);
  } else {
    playlist.songIds.push(id);
  }

  saveCustomPlaylists();
  renderPlaylistCollections();
  updatePlaylist(getFilteredTracks());
  updatePlaylistActionButton();
}

function animateSwipe(direction) {
  const className = direction === 'left' ? 'swipe-left' : 'swipe-right';
  playerCard.style.setProperty('--swipe-offset', direction === 'left' ? '-18px' : '18px');
  playerCard.classList.add(className);
  window.requestAnimationFrame(() => {
    playerCard.classList.remove(className);
  });
}

function loadTheme() {
  const storedTheme = localStorage.getItem(STORAGE_THEME);
  if (storedTheme === 'light' || storedTheme === 'dark') {
    applyTheme(storedTheme);
  } else {
    applyTheme(themeMode);
  }
}

function applyTheme(mode) {
  themeMode = mode;
  document.body.classList.toggle('light-theme', mode === 'light');
  themeToggleBtn.textContent = mode === 'light' ? '☀️' : '🌙';
  localStorage.setItem(STORAGE_THEME, mode);
}

function showLoading() {
  loadingOverlay.classList.remove('hidden');
}

function hideLoading() {
  loadingOverlay.classList.add('hidden');
}

function updateMiniPlayer(track) {
  miniArt.src = track.albumArt;
  miniTitle.textContent = track.title;
  miniStatus.textContent = isPlaying ? 'Playing now' : 'Ready to play';
  equalizer.classList.toggle('playing', isPlaying);
  updatePlaylistActionButton();
}

function getFilteredTracks() {
  const query = searchInput.value.trim().toLowerCase();
  const baseTracks = activePlaylistId !== null
    ? tracks.filter((track) => customPlaylists.find((playlist) => playlist.id === activePlaylistId)?.songIds.includes(track.id))
    : tracks;

  return baseTracks.filter((track) => {
    const matchesCategory = playlistCategory === 'all' || track.category === playlistCategory;
    const matchesSearch = track.title.toLowerCase().includes(query) || track.artist.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function openPlaylistModal() {
  playlistModal.classList.remove('hidden');
  playlistNameInput.value = '';
  playlistNameInput.focus();
}

function closePlaylistModal() {
  playlistModal.classList.add('hidden');
}

function createPlaylist() {
  const name = playlistNameInput.value.trim();
  if (!name) return;
  const id = Date.now();
  customPlaylists.push({ id, name, songIds: [] });
  saveCustomPlaylists();
  closePlaylistModal();
  renderPlaylistCollections();
}

function renderPlaylistCollections() {
  let collections = document.querySelector('#playlist-collections');
  if (!collections) {
    const collectionsEl = document.createElement('ul');
    collectionsEl.id = 'playlist-collections';
    collectionsEl.className = 'playlist-collections';
    document.querySelector('.playlist-panel').appendChild(collectionsEl);
    collections = collectionsEl;
  }

  if (customPlaylists.length === 0) {
    collections.innerHTML = '<li class="empty-state">No custom playlists yet. Create one!</li>';
    return;
  }

  collections.innerHTML = customPlaylists.map((playlist) => {
    const activeClass = activePlaylistId === playlist.id ? 'active' : '';
    return `
      <li class="playlist-collection ${activeClass}" data-id="${playlist.id}">
        <span>${playlist.name}</span>
        <span>${playlist.songIds.length} songs</span>
      </li>
    `;
  }).join('');
}

function selectPlaylist(playlistId) {
  if (activePlaylistId === playlistId) {
    closeActivePlaylist();
    return;
  }

  activePlaylistId = playlistId;
  playlistCategory = 'all';
  playlistTabsEl.querySelectorAll('.tab').forEach((tab) => tab.classList.remove('active'));
  renderPlaylistCollections();
  updatePlaylist(getFilteredTracks());
  updatePlaylistActionButton();
}

function closeActivePlaylist() {
  activePlaylistId = null;
  playlistCategory = 'all';
  playlistTabsEl.querySelector('[data-category="all"]').classList.add('active');
  renderPlaylistCollections();
  updatePlaylist(getFilteredTracks());
  updatePlaylistActionButton();
}

function switchPlaylistCategory(category) {
  playlistCategory = category;
  playlistTabsEl.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.category === category);
  });
  updatePlaylist(getFilteredTracks());
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
}

function isFavorite(trackId) {
  return favorites.has(Number(trackId));
}

function updateActivePlaylistItem() {
  const items = playlistEl.querySelectorAll('li');
  items.forEach((item) => {
    item.classList.toggle('active', Number(item.dataset.id) === currentTrackIndex);
  });
}

function updatePlaylist(filteredTracks = currentSearchResults) {
  playlistEl.innerHTML = filteredTracks.map((track) => {
    const heart = isFavorite(track.id) ? '❤️' : '🤍';
    return `
      <li data-id="${track.id}">
        <img class="playlist-thumb" src="${track.albumArt}" alt="${track.title} thumbnail" />
        <div class="song-info">
          <span class="song-title">${track.title}</span>
          <span class="song-artist">${track.artist}</span>
        </div>
        <button class="favorite-btn ${isFavorite(track.id) ? 'favorited' : ''}" data-action="favorite" aria-label="Toggle favorite">${heart}</button>
      </li>
    `;
  }).join('');

  updateActivePlaylistItem();
}

function buildFavoritesPanel() {
  const favoriteTracks = tracks.filter((track) => isFavorite(track.id));
  if (favoriteTracks.length === 0) {
    favoritesListEl.innerHTML = '<li class="empty-state">No favorites yet. Tap the heart to save songs.</li>';
    return;
  }

  favoritesListEl.innerHTML = favoriteTracks.map((track) => {
    return `
      <li data-id="${track.id}">
        <div class="song-info">
          <span class="song-title">${track.title}</span>
          <span class="song-artist">${track.artist}</span>
        </div>
        <button class="remove-fav-btn" data-action="remove-favorite" aria-label="Remove favorite">✕</button>
      </li>
    `;
  }).join('');
}

function toggleFavorite(trackId) {
  const id = Number(trackId);
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  saveFavorites();
  updatePlaylist(currentSearchResults);
  buildFavoritesPanel();
}

function filterTracks() {
  currentSearchResults = getFilteredTracks();
  updatePlaylist(currentSearchResults);
}

playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);
searchInput.addEventListener('input', filterTracks);
audio.addEventListener('loadstart', showLoading);
audio.addEventListener('canplaythrough', () => {
  hideLoading();
  updateDuration();
  updateProgress();
});
audio.addEventListener('playing', () => {
  hideLoading();
  miniStatus.textContent = 'Playing now';
});
audio.addEventListener('pause', () => {
  miniStatus.textContent = 'Paused';
});
audio.addEventListener('waiting', showLoading);
audio.addEventListener('error', hideLoading);
audio.addEventListener('ended', () => {
  if (repeatMode === 'one') {
    audio.currentTime = 0;
    playTrack();
    return;
  }
  if (repeatMode === 'none' && currentTrackIndex === tracks.length - 1) {
    pauseTrack();
    audio.currentTime = audio.duration;
    return;
  }
  nextTrack();
});
progressBar.addEventListener('input', setProgress);
volumeSlider.addEventListener('input', setVolume);
shuffleBtn.addEventListener('click', () => {
  shuffleEnabled = !shuffleEnabled;
  updateShuffleButton();
});
repeatBtn.addEventListener('click', cycleRepeatMode);
createPlaylistBtn.addEventListener('click', openPlaylistModal);
savePlaylistBtn.addEventListener('click', createPlaylist);
cancelPlaylistBtn.addEventListener('click', closePlaylistModal);
playlistModal.addEventListener('click', (event) => {
  if (event.target === playlistModal) closePlaylistModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closePlaylistModal();
});
playlistActionBtn.addEventListener('click', () => {
  if (activePlaylistId !== null) {
    togglePlaylistMembership(currentTrackIndex);
  }
});
playlistPanel.addEventListener('click', (event) => {
  const collectionItem = event.target.closest('.playlist-collection');
  if (!collectionItem) return;
  selectPlaylist(Number(collectionItem.dataset.id));
});
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateDuration);
playlistTabsEl.addEventListener('click', (event) => {
  const tab = event.target.closest('.tab');
  if (!tab) return;
  switchPlaylistCategory(tab.dataset.category);
});
themeToggleBtn.addEventListener('click', () => {
  applyTheme(themeMode === 'dark' ? 'light' : 'dark');
});

playlistEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="favorite"]');
  if (button) {
    const item = button.closest('li');
    if (item) toggleFavorite(item.dataset.id);
    return;
  }

  const item = event.target.closest('li');
  if (!item) return;
  const trackId = Number(item.dataset.id);
  if (currentTrackIndex !== trackId) {
    currentTrackIndex = trackId;
    loadTrack(currentTrackIndex);
    animateSwipe('left');
  }
  playTrack();
});

favoritesListEl.addEventListener('click', (event) => {
  const removeBtn = event.target.closest('[data-action="remove-favorite"]');
  if (removeBtn) {
    const item = removeBtn.closest('li');
    if (item) toggleFavorite(item.dataset.id);
    return;
  }

  const item = event.target.closest('li');
  if (!item) return;
  const trackId = Number(item.dataset.id);
  if (currentTrackIndex !== trackId) {
    currentTrackIndex = trackId;
    loadTrack(currentTrackIndex);
    animateSwipe('left');
  }
  playTrack();
});

loadFavorites();
loadCustomPlaylists();
renderPlaylistCollections();
loadTheme();
setVolume();
updateRepeatButton();
updateShuffleButton();
currentSearchResults = getFilteredTracks();
updatePlaylist(currentSearchResults);
buildFavoritesPanel();
loadTrack(currentTrackIndex);
