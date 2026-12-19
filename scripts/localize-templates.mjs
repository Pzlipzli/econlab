import {parse as parseSfc} from '@vue/compiler-sfc'
import {parse} from '@vue/compiler-dom'
import MagicString from 'magic-string'
const han=/[\u3400-\u9fff]/
const attributes=new Set(['title','aria-label','aria-description','alt','placeholder','label','caption','description','unit','heading'])
const attr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;')
export function localizeTemplates(){return {name:'econlab-localized-presentation',enforce:'pre',transform(source,id){
 if(!id.endsWith('.vue'))return
 const {descriptor}=parseSfc(source);if(!descriptor.template)return
 const start=descriptor.template.loc.start.offset,ast=parse(descriptor.template.content),out=new MagicString(source)
 function replace(loc,value){out.overwrite(start+loc.start.offset,start+loc.end.offset,value)}
 function walk(n){
  if(n.type===2&&han.test(n.content))replace(n.loc,'{{ $display('+JSON.stringify(n.content)+') }}')
  if(n.type===5)replace(n.content.loc,'$display('+n.content.content+')')
  for(const p of n.props||[]){
   if(p.type===6&&attributes.has(p.name)&&han.test(p.value?.content||''))replace(p.loc,':'+p.name+'="'+attr('$display('+JSON.stringify(p.value.content)+')')+'"')
   if(p.type===7&&p.exp&&((p.name==='bind'&&attributes.has(p.arg?.content))||p.name==='text'))replace(p.exp.loc,'$display('+p.exp.content+')')
  }
  n.children?.forEach(walk)
 }
 walk(ast);return {code:out.toString(),map:out.generateMap({hires:true})}
}}}
