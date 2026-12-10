import { audioReady } from './audio-bank.js?v=062r1';
import { initializeGame } from './game.js?v=062r1';
import { initializeCampaign } from './campaign.js?v=062r1';
try { await audioReady; await initializeGame({showcase:false}); initializeCampaign(); document.documentElement.dataset.tttReady='true'; } catch(error){document.documentElement.dataset.tttReady='error';console.error(error);document.body.insertAdjacentHTML('beforeend','<p>Beta loading failed. Please reload.</p>');}
