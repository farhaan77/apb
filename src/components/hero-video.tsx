'use client';

import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import {Pause,Play} from 'lucide-react';

const source='/videos/apb-hero-rally.mp4';
const subscribe=()=>()=>{};

export function HeroVideo() {
  const video=useRef<HTMLVideoElement>(null);
  const userPaused=useRef(false);
  const userRequested=useRef(false);
  const [playing,setPlaying]=useState(false);
  const [hasFrame,setHasFrame]=useState(false);
  const [failed,setFailed]=useState(false);
  const enhanced=useSyncExternalStore(subscribe,()=>true,()=>false);

  useEffect(()=>{
    const media=video.current!;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
    let visible=false;
    const sync=()=>{
      const allowed=userRequested.current||(!motion.matches&&!saveData);
      if(visible&&!document.hidden&&!userPaused.current&&allowed) {
        if(!media.getAttribute('src'))media.src=source;
        media.muted=true;
        void media.play().catch(()=>{/* The image and manual play control remain available. */});
      } else media.pause();
    };
    const onPreferenceChange=()=>{userRequested.current=false;sync();};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();},{threshold:.05});
    observer.observe(media);
    document.addEventListener('visibilitychange',sync);
    motion.addEventListener('change',onPreferenceChange);
    return ()=>{
      observer.disconnect();
      document.removeEventListener('visibilitychange',sync);
      motion.removeEventListener('change',onPreferenceChange);
      media.pause();
      media.removeAttribute('src');
      media.load();
    };
  },[]);

  const toggle=()=>{
    const media=video.current!;
    if(!media.paused) {userPaused.current=true;media.pause();}
    else {
      userPaused.current=false;
      userRequested.current=true;
      if(!media.getAttribute('src'))media.src=source;
      media.muted=true;
      void media.play().catch(()=>{/* Autoplay restrictions do not hide the fallback image. */});
    }
  };

  return <>
    <video ref={video} className="hero-video" data-has-frame={hasFrame&&!failed} width={1280} height={720} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}
      onPlaying={()=>{setPlaying(true);setHasFrame(true);}}
      onPause={()=>setPlaying(false)} onError={()=>{setPlaying(false);setFailed(true);}} />
    {enhanced&&!failed&&<div className="hero-video-tools"><span>DEMO MATCH FOOTAGE</span><button type="button" className="hero-video-toggle" onClick={toggle}>{playing?<Pause size={14} aria-hidden="true" />:<Play size={14} aria-hidden="true" />}<span>{playing?'Pause video':'Play video'}</span></button></div>}
  </>;
}
