const App = (() => {
  let currentView = 'home';
  let searchTimer = null;

  function playTrack(index) {
    const tracks = Tracks.getTracks();
    if (!tracks[index]) return;
    Player.load(tracks[index], index);
  }

  function handleLike(index) {
    const isNowLiked = Tracks.toggleLike(index);
    if (Player.getCurrentIndex() === index) {
      UI.setPlayerLiked(isNowLiked);
    }
    renderCurrentView();
  }

  function renderCurrentView() {
    UI.els.tracksList.innerHTML = '';
    Tracks.renderList(
      UI.els.tracksList,
      Player.getCurrentIndex(),
      playTrack,
      handleLike
    );
  }

  async function loadGenre(genre) {
    UI.showLoading(true);
    UI.els.tracksList.innerHTML = '';
    try {
      const results = await API.search(genre, 25);
      Tracks.setTracks(results);
      renderCurrentView();
    } catch {
      UI.els.tracksList.innerHTML = '<div class="empty-state">Could not load tracks. Check your connection.</div>';
    }
    UI.showLoading(false);
  }

  async function loadSearch(query) {
    if (!query.trim() || query.trim().length < 2) return;
    UI.showLoading(true);
    UI.els.tracksList.innerHTML = '';
    UI.setSectionTitle(`Results for "${query}"`);
    UI.setActivePill(null);
    try {
      const results = await API.search(query, 25);
      Tracks.setTracks(results);
      renderCurrentView();
    } catch {
      UI.els.tracksList.innerHTML = '<div class="empty-state">Search failed. Try again.</div>';
    }
    UI.showLoading(false);
  }

  function switchGenre(genre, label) {
    currentView = 'home';
    UI.setSectionTitle(label || genre.charAt(0).toUpperCase() + genre.slice(1));
    UI.setActivePill(genre);
    loadGenre(genre);
  }

  function switchToLiked() {
    currentView = 'liked';
    UI.setSectionTitle('Liked Songs');
    UI.setActivePill(null);
    const liked = Tracks.getLikedTracks();
    const savedTracks = Tracks.getTracks();
    Tracks.setTracks(liked);
    renderCurrentView();
    Tracks.setTracks(savedTracks);
  }

  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach(el => {
      el.addEventListener('click', () => {
        UI.setActiveNav(el);
        const view = el.dataset.view;
        const genre = el.dataset.genre;
        if (view === 'liked') {
          switchToLiked();
        } else if (genre) {
          switchGenre(genre);
        } else {
          switchGenre('pop', 'Trending Now');
        }
      });
    });

    document.querySelectorAll('.pill').forEach(pill => {
      pill.addEventListener('click', () => {
        switchGenre(pill.dataset.genre);
        UI.setActiveNav(null);
      });
    });

    UI.els.searchInput.addEventListener('input', e => {
      clearTimeout(searchTimer);
      const val = e.target.value;
      searchTimer = setTimeout(() => loadSearch(val), 500);
    });

    UI.els.searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        clearTimeout(searchTimer);
        loadSearch(e.target.value);
      }
    });

    document.getElementById('playBtn').addEventListener('click', () => Player.togglePlay());

    document.getElementById('prevBtn').addEventListener('click', () => {
      const idx = Tracks.getPrevIndex(Player.getCurrentIndex());
      if (idx >= 0) playTrack(idx);
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
      const idx = Tracks.getNextIndex(Player.getCurrentIndex(), Player.isShuffle());
      if (idx >= 0) playTrack(idx);
    });

    document.getElementById('shuffleBtn').addEventListener('click', () => {
      const active = Player.toggleShuffle();
      UI.setShuffleActive(active);
    });

    document.getElementById('repeatBtn').addEventListener('click', () => {
      const active = Player.toggleRepeat();
      UI.setRepeatActive(active);
    });

    UI.els.progressBar.addEventListener('click', e => {
      Player.seek(UI.getProgressRatio(e));
    });

    UI.els.volBar.addEventListener('click', e => {
      const ratio = UI.getVolumeRatio(e);
      Player.setVolume(ratio);
      UI.setVolumeFill(ratio);
    });

    UI.els.likePlayerBtn.addEventListener('click', () => {
      const idx = Player.getCurrentIndex();
      if (idx < 0) return;
      const nowLiked = Tracks.toggleLike(idx);
      UI.setPlayerLiked(nowLiked);
      renderCurrentView();
    });
  }

  function bindPlayerCallbacks() {
    Player.on('trackChange', (track, index) => {
      UI.updatePlayerInfo(track);
      UI.setPlayerLiked(Tracks.isLiked(index));
      renderCurrentView();
    });

    Player.on('playStateChange', playing => {
      UI.setPlayState(playing);
    });

    Player.on('timeUpdate', (current, duration) => {
      UI.updateProgress(current, duration);
    });

    Player.on('end', () => {
      const idx = Tracks.getNextIndex(Player.getCurrentIndex(), Player.isShuffle());
      if (idx >= 0) playTrack(idx);
      else UI.setPlayState(false);
    });
  }

  function init() {
    bindEvents();
    bindPlayerCallbacks();
    switchGenre('pop', 'Trending Now');
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
