import test from 'node:test'
import assert from 'node:assert/strict'
import {gameChapters} from './bankGame.js'
import {storyPanelCue,panelCueAction} from './storyPanelCue.js'
test('both branch news open their article and bond sales show the economy after payment',()=>{
 for(const key of ['fiscal','monetary']){
 const news=storyPanelCue(gameChapters[key][0]);assert.equal(news.panel,'news');assert.equal(news.expandNews,true);assert.equal(news.delay,250);
 const sale=gameChapters[key].find(l=>l.event==='sale'),cue=storyPanelCue(sale);
 assert.equal(cue.panel,'economy');assert.ok(cue.delay>=4800);assert.equal(sale.panel,'economy');
 assert.equal(storyPanelCue(gameChapters[key].at(-1)).panel,'economy');
 }
});
test('ordinary dialogue preserves panels and consecutive cues update without reopening',()=>{
 assert.equal(storyPanelCue({zh:'ordinary dialogue'}),null);assert.equal(panelCueAction('ledger',null),'keep');
 for(const panel of ['economy','ledger','news','bonds'])assert.equal(panelCueAction(panel,storyPanelCue({panel})),'update');
 assert.equal(panelCueAction('news',storyPanelCue({panel:'economy'})),'open');
 const policy=storyPanelCue(gameChapters.fiscal.find(l=>l.event==='government'));assert.equal(policy.focus,'政府');assert.equal(policy.sheet,'policy');
 assert.equal(storyPanelCue({panel:'ledger'},{arriving:true}).delay,2400);
 assert.equal(storyPanelCue(gameChapters.intro.at(-1)).panel,'choice');
});
