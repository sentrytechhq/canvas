/** Reserve only actual overlap, including Android windows already resized by the OS. */
export function keyboardOverlap(top:number,height:number,keyboardTop:number|null) {
  return keyboardTop === null ? 0 : Math.max(0,Math.min(height,top+height-keyboardTop));
}
/** Smallest scroll that reveals the active field inside the measured scroll viewport. */
export function inputScrollTarget(offset:number,viewportTop:number,viewportHeight:number,inputTop:number,inputHeight:number,gap=16) {
  if (viewportHeight <= 0 || inputHeight <= 0) return null;
  const top=viewportTop+gap, bottom=viewportTop+viewportHeight-gap;
  const delta=inputHeight>bottom-top || inputTop<top ? inputTop-top : inputTop+inputHeight>bottom ? inputTop+inputHeight-bottom : 0;
  return Math.abs(delta)<1 ? null : Math.max(0,offset+delta);
}
