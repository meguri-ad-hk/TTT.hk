const UltimateUI=PresentationControllers.createUltimate({ready:()=>UltimateState.ready(),armed:()=>runtime.armed52,locked:()=>paused||MatchPlay.blocked(),charge:()=>runtime.st.us,canCommit:(gs,summary)=>DecisionInteraction.canCommit(gs,summary),decision:()=>decision(),forecast:d=>forecast(d.i,false,mode==='serve'?null:runtime.st.ball,d.choice),query:q});
const ScorePresentation=PresentationControllers.createScore(()=>renderHeader());
function renderDecisionDeck(selection,gs=null,summary=false){q('.panel').innerHTML=`<div class="deck">${metrics()}${selection}${footer(gs,summary)}</div>`;UltimateUI.apply(gs,summary);}

