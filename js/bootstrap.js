import { audioReady } from './audio-bank.js?v=062';
import { initializeGame } from './game.js?v=062';
try { await audioReady; await initializeGame(); document.documentElement.dataset.tttReady='true'; } catch (error) { document.documentElement.dataset.tttReady='error'; document.getElementById('build55').textContent='BUILD ERROR — reload'; console.error(error); }
