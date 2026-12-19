// A native dialog receives backdrop clicks on itself, outside its rectangle.
export function dismissBackdrop(event,close){
 const dialog=event.currentTarget
 if(event.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()
}
