const Tracks = (() => {
  let allTracks = [];
  const liked = new Set();

  function setTracks(list) {
    allTracks = list;
  }

  function getTracks() {
    return allTracks;
  }

  function getLikedTracks() {
    return allTracks.filter((_, i) => liked.has(trackKey(i, _)));
  }

  function trackKey(index, track) {
    return `${index}-${track.trackId}`;
  }

  function toggleLike(index) {
    const track = allTracks[index];
    if (!track) return false;
    const key = trackKey(index, track);
    if (liked.has(key)) {
      liked.delete(key);
      return false;
    } else {
      liked.add(key);
      return true;
    }
  }

  function isLiked(index) {
    const track = allTracks[index];
    if (!track) return false;
    return liked.has(trackKey(index, track));
  }

  function formatMs(ms) {
    if (!ms) return '—';
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = String(totalSec % 60).padStart(2, '0');
    return `${min}:${sec}`;
  }

  function formatSec(sec) {
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${m}:${s}`;
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function getNextIndex(currentIndex, shuffleEnabled) {
    if (shuffleEnabled) {
      const available = allTracks
        .map((_, i) => i)
        .filter(i => i !== currentIndex);
      if (!available.length) return currentIndex;
      return available[Math.floor(Math.random() * available.length)];
    }
    return currentIndex < allTracks.length - 1 ? currentIndex + 1 : -1;
  }

  function getPrevIndex(currentIndex) {
    return currentIndex > 0 ? currentIndex - 1 : -1;
  }

  function renderList(containerEl, currentPlayingIndex, onPlay, onLike) {
    if (!allTracks.length) {
      containerEl.innerHTML = '<div class="empty-state">No tracks found.</div>';
      return;
    }

    containerEl.innerHTML = allTracks.map((track, i) => {
      const playing = i === currentPlayingIndex;
      const likedTrack = isLiked(i);
      const numCell = playing
        ? `<div class="playing-bars"><div class="playing-bar"></div><div class="playing-bar"></div><div class="playing-bar"></div></div>`
        : `${i + 1}`;

      return `
        <div class="track-item${playing ? ' playing' : ''}" data-index="${i}">
          <div class="track-num">${numCell}</div>
          <img class="track-art" src="${escapeHTML(track.artworkUrl60 || '')}" loading="lazy" alt="">
          <div class="track-info">
            <div class="track-name">${escapeHTML(track.trackName || 'Unknown')}</div>
            <div class="track-artist">${escapeHTML(track.artistName || '')} &middot; ${escapeHTML(track.collectionName || '')}</div>
          </div>
          <div class="track-duration">${formatMs(track.trackTimeMillis)}</div>
          <button class="track-like-btn${likedTrack ? ' liked' : ''}" data-index="${i}" title="Like">
            <svg fill="${likedTrack ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>
        </div>
      `;
    }).join('');

    containerEl.querySelectorAll('.track-item').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('.track-like-btn')) return;
        onPlay(parseInt(el.dataset.index, 10));
      });
    });

    containerEl.querySelectorAll('.track-like-btn').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        onLike(parseInt(btn.dataset.index, 10));
      });
    });
  }

  return {
    setTracks,
    getTracks,
    getLikedTracks,
    toggleLike,
    isLiked,
    formatMs,
    formatSec,
    getNextIndex,
    getPrevIndex,
    renderList,
  };
})();
