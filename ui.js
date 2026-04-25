const UI = (() => {
  const els = {
    playerArt: document.getElementById('playerArt'),
    playerTitle: document.getElementById('playerTitle'),
    playerArtist: document.getElementById('playerArtist'),
    playIcon: document.getElementById('playIcon'),
    pauseIcon: document.getElementById('pauseIcon'),
    progressFill: document.getElementById('progressFill'),
    progressBar: document.getElementById('progressBar'),
    progressThumb: document.getElementById('progressThumb'),
    curTime: document.getElementById('curTime'),
    durTime: document.getElementById('durTime'),
    volBar: document.getElementById('volBar'),
    volFill: document.getElementById('volFill'),
    loading: document.getElementById('loading'),
    tracksList: document.getElementById('tracksList'),
    sectionTitle: document.getElementById('sectionTitle'),
    searchInput: document.getElementById('searchInput'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    likePlayerBtn: document.getElementById('likePlayerBtn'),
  };

  function showLoading(visible) {
    els.loading.classList.toggle('hidden', !visible);
  }

  function setPlayState(playing) {
    els.playIcon.style.display = playing ? 'none' : 'block';
    els.pauseIcon.style.display = playing ? 'block' : 'none';
  }

  function updatePlayerInfo(track) {
    els.playerTitle.textContent = track.trackName || 'Unknown';
    els.playerArtist.textContent = track.artistName || '';
    els.playerArt.src = track.artworkUrl100 || track.artworkUrl60 || '';
  }

  function updateProgress(current, duration) {
    if (!duration) return;
    const pct = (current / duration) * 100;
    els.progressFill.style.width = `${pct}%`;
    els.progressThumb.style.left = `calc(${pct}% - 6px)`;
    els.curTime.textContent = Tracks.formatSec(current);
    els.durTime.textContent = Tracks.formatSec(duration);
  }

  function setSectionTitle(title) {
    els.sectionTitle.textContent = title;
  }

  function setActivePill(genre) {
    document.querySelectorAll('.pill').forEach(p => {
      p.classList.toggle('active', p.dataset.genre === genre);
    });
  }

  function setActiveNav(el) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (el) el.classList.add('active');
  }

  function setShuffleActive(active) {
    els.shuffleBtn.classList.toggle('active', active);
  }

  function setRepeatActive(active) {
    els.repeatBtn.classList.toggle('active', active);
  }

  function setPlayerLiked(liked) {
    els.likePlayerBtn.classList.toggle('liked', liked);
    const svg = els.likePlayerBtn.querySelector('svg');
    if (svg) svg.setAttribute('fill', liked ? 'currentColor' : 'none');
  }

  function getProgressRatio(event) {
    const rect = els.progressBar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  }

  function getVolumeRatio(event) {
    const rect = els.volBar.getBoundingClientRect();
    return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  }

  function setVolumeFill(ratio) {
    els.volFill.style.width = `${ratio * 100}%`;
  }

  return {
    els,
    showLoading,
    setPlayState,
    updatePlayerInfo,
    updateProgress,
    setSectionTitle,
    setActivePill,
    setActiveNav,
    setShuffleActive,
    setRepeatActive,
    setPlayerLiked,
    getProgressRatio,
    getVolumeRatio,
    setVolumeFill,
  };
})();
