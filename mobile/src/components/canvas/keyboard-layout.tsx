import { forwardRef, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Keyboard, Platform, ScrollView, TextInput, View, type ScrollViewInstance, type ScrollViewProps, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import { inputScrollTarget, keyboardOverlap } from '@/utils/keyboard-geometry';

/** One avoidance layer per native window. Measure the current window bounds rather
 * than adding a whole keyboard height on top of Android's native resize. */
export function KeyboardFrame({children,style,enabled=true,bottomInset=0}: {children:ReactNode;style?:StyleProp<ViewStyle>;enabled?:boolean;bottomInset?:number}) {
  const view=useRef<ViewInstance>(null), keyboardTop=useRef<number|null>(null), mounted=useRef(true);
  const [bottom,setBottom]=useState(0);
  const measure=useCallback(()=>{
    view.current?.measureInWindow((_x,y,_width,height)=>{if(mounted.current) setBottom(keyboardOverlap(y,height,keyboardTop.current));});
  },[]);
  useEffect(()=>{
    mounted.current=true;
    if (!enabled) return ()=>{mounted.current=false;};
    // React Native Web does not implement metrics; native runtimes may provide it.
    keyboardTop.current=typeof Keyboard.metrics==='function' ? Keyboard.metrics()?.screenY ?? null : null;
    measure();
    const show=Keyboard.addListener(Platform.OS==='ios' ? 'keyboardWillChangeFrame' : 'keyboardDidShow',event=>{
      keyboardTop.current=event.endCoordinates.screenY;measure();
    });
    const hide=Keyboard.addListener('keyboardDidHide',()=>{keyboardTop.current=null;setBottom(0);});
    // Re-measure after the keyboard/OS resize animation settles as well.
    const settled=Keyboard.addListener('keyboardDidChangeFrame',event=>{keyboardTop.current=event.endCoordinates.screenY;measure();});
    return ()=>{mounted.current=false;show.remove();hide.remove();settled.remove();};
  },[enabled,measure]);
  return <View ref={view} collapsable={false} onLayout={enabled ? measure : undefined} style={[style,enabled && {paddingBottom:bottomInset+bottom}]}>{children}</View>;
}

/** Focus events bubble from every nested TextInput, including custom numeric fields.
 * The nearest vertical scroller owns the reveal, so nested filter panels do not fight. */
export const KeyboardScrollView=forwardRef<ScrollViewInstance,ScrollViewProps>(function KeyboardScrollView({onFocus,onBlur,onLayout,onScroll,onContentSizeChange,...props},forwardedRef){
  const scroll=useRef<ScrollViewInstance>(null), offset=useRef(0), inside=useRef(false), frame=useRef<number|null>(null);
  const reveal=useCallback(()=>{
    // Browsers reveal focused DOM inputs themselves. The native focus API and
    // measureInWindow input handles are not available in React Native Web.
    if(Platform.OS==='web' || typeof TextInput.State.currentlyFocusedInput!=='function') return;
    if(frame.current!==null) cancelAnimationFrame(frame.current);
    frame.current=requestAnimationFrame(()=>{
      frame.current=null;
      const field=TextInput.State.currentlyFocusedInput(), viewport=scroll.current;
      if(!inside.current || !field || !viewport) return;
      viewport.measureInWindow((_x,y,_width,height)=>field.measureInWindow((_fx,fy,_fw,fh)=>{
        if(!inside.current || TextInput.State.currentlyFocusedInput()!==field) return;
        const target=inputScrollTarget(offset.current,y,height,fy,fh);
        if(target!==null) viewport.scrollTo({y:target,animated:true});
      }));
    });
  },[]);
  useEffect(()=>{
    const shown=Keyboard.addListener('keyboardDidShow',reveal), changed=Keyboard.addListener('keyboardDidChangeFrame',reveal);
    return ()=>{shown.remove();changed.remove();if(frame.current!==null) cancelAnimationFrame(frame.current);};
  },[reveal]);
  return <ScrollView {...props} ref={value=>{scroll.current=value;if(typeof forwardedRef==='function') forwardedRef(value);else if(forwardedRef) forwardedRef.current=value;}}
    automaticallyAdjustKeyboardInsets={false} keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS==='ios' ? 'interactive' : 'on-drag'} scrollEventThrottle={16}
    onFocus={event=>{inside.current=true;onFocus?.(event);event.stopPropagation();reveal();}}
    onBlur={event=>{inside.current=false;onBlur?.(event);event.stopPropagation();}}
    onLayout={event=>{onLayout?.(event);reveal();}} onContentSizeChange={(width,height)=>{onContentSizeChange?.(width,height);reveal();}}
    onScroll={event=>{offset.current=event.nativeEvent.contentOffset.y;onScroll?.(event);}} />;
});
