import {defineComponent,h} from 'vue'

// Sixteen-unit silhouettes share the sprite grid. Use integer steps, even
// when rotating, so small menu and dialogue icons keep a square edge.
const arrow='M1 7H10V6H9V5H8V4H7V3H6V1H9V2H10V3H11V4H12V5H13V6H14V7H15V9H14V10H13V11H12V12H11V13H10V14H9V15H6V13H7V12H8V11H9V10H10V9H1Z'
const chevron='M4 2H7V3H8V4H9V5H10V6H11V7H12V9H11V10H10V11H9V12H8V13H7V14H4V12H5V11H6V10H7V9H8V7H7V6H6V5H5V4H4Z'
const diagonal='M4 2H14V12H12V6H11V7H10V8H9V9H8V10H7V11H6V12H5V13H4V14H2V12H3V11H4V10H5V9H6V8H7V7H8V6H9V5H10V4H4Z'

function icon(d,rotation=0){
 return defineComponent({
  props:{size:{type:[Number,String],default:20}},
  setup(props){
   return ()=>h('svg',{
    class:'pixel-arrow',viewBox:'0 0 16 16',width:props.size,height:props.size,
    fill:'currentColor',stroke:'none','shape-rendering':'crispEdges',
    'aria-hidden':'true',focusable:'false'
   },[h('path',{d,transform:'rotate('+rotation+' 8 8)'})])
  }
 })
}
export const ArrowRight=icon(arrow)
export const ArrowLeft=icon(arrow,180)
export const ArrowUp=icon(arrow,-90)
export const ArrowDown=icon(arrow,90)
export const ArrowUpRight=icon(diagonal)
export const ChevronRight=icon(chevron)
export const ChevronLeft=icon(chevron,180)
export const ChevronDown=icon(chevron,90)
