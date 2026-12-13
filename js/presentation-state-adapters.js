const UltimateUI=PresentationControllers.createUltimate({ready:()=>UltimateState.ready(),armed:()=>runtime.armed52,locked:()=>paused||MatchPlay.blocked(),charge:()=>runtime.st.us,canCommit:(gs,summary)=>DecisionInteraction.canCommit(gs,summary),decision:()=>decision(),forecast:d=>forecast(d.i,false,mode==='serve'?null:runtime.st.ball,d.choice),query:q});
const ScorePresentation=PresentationControllers.createScore(()=>renderHeader());
function renderDecisionDeck(selection,gs=null,summary=false){q('.panel').innerHTML=`<div class="deck">${metrics()}${selection}${footer(gs,summary)}</div>`;UltimateUI.apply(gs,summary);fitMetricDeltas();}

/* A measured fallback for exceptionally long values; never move the numeric centre. */
function fitMetricDeltas(){for(const cell of document.querySelectorAll('.metric')){delete cell.dataset.deltaLayout;const d=cell.querySelector('.delta');if(!d||d.hidden)continue;if(d.getBoundingClientRect().right>cell.getBoundingClientRect().right-2)cell.dataset.deltaLayout='below';}}
window.addEventListener('resize',fitMetricDeltas);if(document.fonts?.ready)document.fonts.ready.then(fitMetricDeltas);
