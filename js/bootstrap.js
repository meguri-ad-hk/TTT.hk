// Wait for original audio data before starting the classic-script runtime.
(async () => {
  if(window.TTT_CINEMATIC_BUILD!=="0.55") { document.getElementById("build55").textContent="BUILD MISMATCH — reload latest deployment"; document.documentElement.dataset.tttReady="error"; console.error("TTT cinematic build mismatch"); return; }
  await window.TTT_AUDIO_READY;
  const script = document.createElement('script');
  script.src = './js/game.js?v=055';
  script.onload = () => {const ok=window.TTT_BUILD?.runtime==="0.55"; document.documentElement.dataset.tttReady=ok?'true':'error'; if(!ok)document.getElementById("build55").textContent="BUILD MISMATCH — reload latest deployment";};
  script.onerror = () => { document.documentElement.dataset.tttReady = 'error'; console.error('TTT game runtime failed to load'); };
  document.body.append(script);
})();
