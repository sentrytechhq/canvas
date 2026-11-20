import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {transformSync} from 'esbuild';
import {describe,expect,it} from 'vitest';
const module={exports:{} as {keyboardOverlap:(y:number,h:number,k:number|null)=>number;inputScrollTarget:(offset:number,top:number,height:number,inputTop:number,inputHeight:number,gap?:number)=>number|null}};
new Function('module','exports',transformSync(readFileSync(resolve('../mobile/src/utils/keyboard-geometry.ts'),'utf8'),{loader:'ts',format:'cjs'}).code)(module,module.exports);
const {keyboardOverlap,inputScrollTarget}=module.exports;
describe('keyboard overlap and field visibility',()=>{
  it('reserves space when a keyboard covers a full-size modal window',()=>{
    expect(keyboardOverlap(0,880,580)).toBe(300);
  });
  it('does not double-add space when Android already resized the window',()=>{
    expect(keyboardOverlap(88,492,580)).toBe(0);
    expect(keyboardOverlap(0,580,580)).toBe(0);
  });
  it('accounts for headers and restores no extra inset after keyboard dismissal',()=>{
    expect(keyboardOverlap(88,792,580)).toBe(300);
    expect(keyboardOverlap(88,792,null)).toBe(0);
    expect(keyboardOverlap(0,880,880)).toBe(0);
  });
  it('never reserves negative space or more than the frame height',()=>{
    expect(keyboardOverlap(0,500,900)).toBe(0);
    expect(keyboardOverlap(100,200,0)).toBe(200);
  });
  it('scrolls a covered cash field above the visible viewport and pinned footer',()=>{
    expect(inputScrollTarget(0,200,280,650,48)).toBe(234);
    expect(inputScrollTarget(100,200,280,300,48)).toBeNull();
  });
  it('reveals a field above the viewport without negative scroll positions',()=>{
    expect(inputScrollTarget(200,200,280,150,48)).toBe(134);
    expect(inputScrollTarget(10,200,280,100,48)).toBe(0);
  });
  it('keeps the top of a tall multiline field visible and ignores unmeasured views',()=>{
    expect(inputScrollTarget(0,200,150,250,300)).toBe(34);
    expect(inputScrollTarget(0,0,0,10,48)).toBeNull();
  });
});

describe('shared keyboard frame lifecycle',()=>{
  it('uses measured window bounds, responds to OS resize and clears the inset on hide',()=>{
    const slots:any[]=[];let index=0;let effect:()=>undefined|(()=>void)=()=>undefined;
    const listeners=new Map<string,(event:any)=>void>();
    let height=880;
    const react={
      forwardRef:(fn:unknown)=>fn,
      useRef:(initial:unknown)=>{const key=index++;return slots[key] ??= {current:initial};},
      useState:(initial:unknown)=>{const key=index++;if(!(key in slots))slots[key]=initial;return [slots[key],(value:unknown)=>{slots[key]=value;}];},
      useCallback:(fn:unknown)=>fn,
      useEffect:(fn:typeof effect)=>{effect=fn;},
    };
    const frameModule={exports:{} as {KeyboardFrame:(props:unknown)=>any}};
    const source=transformSync(readFileSync(resolve('../mobile/src/components/canvas/keyboard-layout.tsx'),'utf8'),{loader:'tsx',format:'cjs',jsx:'automatic'}).code;
    new Function('require','module','exports',source)((name:string)=>{
      if(name==='react')return react;
      if(name==='react/jsx-runtime')return {jsx:(type:unknown,props:unknown)=>({type,props}),jsxs:(type:unknown,props:unknown)=>({type,props})};
      if(name==='react-native')return {View:'View',Platform:{OS:'android'},Keyboard:{metrics:()=>undefined,addListener:(key:string,callback:(event:any)=>void)=>{listeners.set(key,callback);return {remove:()=>listeners.delete(key)};}}};
      return module.exports;
    },frameModule,frameModule.exports);
    const render=()=>{index=0;return frameModule.exports.KeyboardFrame({children:'form',style:{flex:1}});};
    let tree=render();tree.props.ref.current={measureInWindow:(callback:Function)=>callback(0,0,400,height)};
    const cleanup=effect();
    listeners.get('keyboardDidShow')!({endCoordinates:{screenY:580}});
    tree=render();expect(tree.props.style.at(-1).paddingBottom).toBe(300);
    height=580;tree.props.onLayout();
    tree=render();expect(tree.props.style.at(-1).paddingBottom).toBe(0);
    listeners.get('keyboardDidHide')!({});
    tree=render();expect(tree.props.style.at(-1).paddingBottom).toBe(0);
    cleanup?.();expect(listeners.size).toBe(0);
  });
});
