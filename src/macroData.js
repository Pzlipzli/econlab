import {dataQuiz} from './dataTransfer.js'
import {shortEvents} from './dataChapter.js'
const p=zh=>({zh,en:zh})
export const quiz=dataQuiz
export const dataModule={title:p('Chapter 2 · 宏观经济数据'),story:shortEvents.map(e=>[e.who,p(e.text)]),quiz,takeaway:{zh:'用同一组价格核对产量，按生产日期确认库存，结合参与率判断失业率变化。',en:'Compare quantities at common prices, count inventory when produced and read unemployment alongside participation.'}}
