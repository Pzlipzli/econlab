// Explicit cues apply to every chapter. End-of-branch explanations take priority
// over the optional branch-choice screen; no cue leaves the current panel alone.
export function storyPanelCue(line,{arriving=false}={}){
 const panel=line.event==='sale'?'economy':line.panel||(line.choice||line.end?'choice':null);
 if(!panel)return null;
 return {panel,delay:line.payment?4900:arriving?2400:250,expandNews:panel==='news',focus:panel==='ledger'?line.focus:undefined,sheet:panel==='ledger'?line.sheet:undefined};
}
export function panelCueAction(currentPanel,cue){return !cue?'keep':currentPanel===cue.panel?'update':'open'}
