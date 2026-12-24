import {macroTransfer} from './macroTransfer.js'
import {dataQuiz} from './dataTransfer.js'
import {incomeQuiz,laborQuiz} from './longRunTransfer.js'
import {solowQuiz} from './transferQuestions.js'
import {corporateModules} from './corporateQuiz.js'
import {investmentModules} from './investmentQuiz.js'
import {internationalModules} from './internationalQuiz.js'
import {moneyModules} from './moneyQuiz.js'
import {microModules} from './microQuiz.js'
export const townStoryChecks={
data:dataQuiz.slice(0,2),
income:incomeQuiz.slice(0,2),
labor:laborQuiz.slice(0,2),
solow:solowQuiz.slice(0,2),
...Object.fromEntries(Object.entries(macroTransfer).map(([id,quiz])=>[id,quiz.slice(0,2)]))
}

for(const [id,m] of Object.entries(microModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(moneyModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(internationalModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(investmentModules))townStoryChecks[id]=m.quiz.slice(0,2)

for(const [id,m] of Object.entries(corporateModules))townStoryChecks[id]=m.quiz.slice(0,2)
