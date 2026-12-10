
// Composition-root-bound commands. One owner registers handlers; views never import the event director.
let handlers=null;
export function bindCommands(next){if(handlers)throw Error('Commands already bound');for(const name of ['play','reset','showcase'])if(typeof next[name]!=='function')throw Error('Missing command '+name);handlers=Object.freeze({...next});}
export function dispatch(name,...args){if(!handlers||!handlers[name])throw Error('Unknown command '+name);return handlers[name](...args);}
