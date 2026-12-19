// Validate generated prose only; model IDs, user input and bilingual chart metadata are data.
export function assertResponseLanguage(language,...texts){
 if(language==='en'&&texts.flat(Infinity).some(text=>typeof text==='string'&&/[\u3400-\u9fff]/u.test(text)))throw Error('invalid_reply_language')
}
