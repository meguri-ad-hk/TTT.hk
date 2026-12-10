// Wait for original audio data before starting the classic-script runtime.
(async () => {
  await window.TTT_AUDIO_READY;
  const script = document.createElement('script');
  script.src = './js/game.js?v=053-stagefix';
  script.onload = () => document.documentElement.dataset.tttReady = 'true';
  script.onerror = () => { document.documentElement.dataset.tttReady = 'error'; console.error('TTT game runtime failed to load'); };
  document.body.append(script);
})();
