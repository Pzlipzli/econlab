export const guidedEnglish={}
export function say(zh,en){
 guidedEnglish[zh]=en
 return zh
}
export const line=(speaker,text)=>({speaker,text})
export const unsure=say('我还拿不准','I’m not sure yet')
