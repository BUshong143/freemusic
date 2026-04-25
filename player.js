const Player = (() => {
  const audio = new Audio();
  audio.volume = 0.8;

  let currentIndex = -1;
  let shuffle = false;
  let repeat = false;
  let onTrackChange = null;
  let onPlayStateChange = null;
  let onTimeUpdate = null;
  let onEnd = null;

  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    if (onTimeUpdate) onTimeUpdate(audio.currentTime, audio.duration);
  });

  audio.addEventListener('ended', () => {
    if (repeat) {
      audio.currentTime = 0;
      audio.play();
    } else {
      if (onEnd) onEnd();
    }
  });

  function load(track, index) {
    currentIndex = index;
    audio.src = track.previewUrl;
    audio.play();
    if (onTrackChange) onTrackChange(track, index);
    if (onPlayStateChange) onPlayStateChange(true);
  }

  function togglePlay() {
    if (!audio.src) return;
    if (audio.paused) {
      audio.play();
      if (onPlayStateChange) onPlayStateChange(true);
    } else {
      audio.pause();
      if (onPlayStateChange) onPlayStateChange(false);
    }
  }

  function seek(ratio) {
    if (!audio.duration) return;
    audio.currentTime = ratio * audio.duration;
  }

  function setVolume(ratio) {
    audio.volume = Math.max(0, Math.min(1, ratio));
  }

  function toggleShuffle() {
    shuffle = !shuffle;
    return shuffle;
  }

  function toggleRepeat() {
    repeat = !repeat;
    return repeat;
  }

  function isPlaying() {
    return !audio.paused;
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  function isShuffle() {
    return shuffle;
  }

  function isRepeat() {
    return repeat;
  }

  function on(event, callback) {
    if (event === 'trackChange') onTrackChange = callback;
    if (event === 'playStateChange') onPlayStateChange = callback;
    if (event === 'timeUpdate') onTimeUpdate = callback;
    if (event === 'end') onEnd = callback;
  }

  return {
    load,
    togglePlay,
    seek,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    isPlaying,
    getCurrentIndex,
    isShuffle,
    isRepeat,
    on,
  };
})();
