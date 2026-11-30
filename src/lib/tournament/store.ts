'use client';
import {useSyncExternalStore} from 'react';
import {createDemo} from '../../data/demo-event.ts';
import {transition,type Action} from './engine.ts';
import {STORAGE_KEY,restoreDemo} from './persistence.ts';

const initial=createDemo();
let state=initial,loaded=false,notice='';
const listeners=new Set<()=>void>();
function emit(){listeners.forEach(listener=>listener());}
function load(){if(loaded||typeof window==='undefined')return;loaded=true;try{const saved=restoreDemo(localStorage.getItem(STORAGE_KEY));state=saved.state;notice=saved.notice;}catch{notice='This browser cannot save demo changes. You can continue until the page reloads.';}}
function snapshot(){load();return state;}
function subscribe(listener:()=>void){listeners.add(listener);const onStorage=(event:StorageEvent)=>{if(event.key!==STORAGE_KEY)return;const saved=restoreDemo(event.newValue);state=saved.state;notice=saved.notice;emit();};window.addEventListener('storage',onStorage);return()=>{listeners.delete(listener);window.removeEventListener('storage',onStorage);};}
function persist(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{notice='Changes are active in this tab, but browser storage is unavailable. They may be lost on reload.';}emit();}
export function dispatch(action:Action){load();const next=transition(state,action);if(next!==state){state=next;persist();}return next;}
export function resetDemo(fullAuction=false){load();const next=createDemo(fullAuction);next.revision=state.revision+1;state=next;notice='';persist();}
const emptySubscribe=()=>()=>{};
export function useDemo(){const value=useSyncExternalStore(subscribe,snapshot,()=>initial);const warning=useSyncExternalStore(subscribe,()=>notice,()=>'');const ready=useSyncExternalStore(emptySubscribe,()=>true,()=>false);return {state:value,warning,ready};}
function subscribeHash(listener:()=>void){window.addEventListener('hashchange',listener);return()=>window.removeEventListener('hashchange',listener);}
export function useHash(fallback:string){return useSyncExternalStore(subscribeHash,()=>window.location.hash.slice(1)||fallback,()=>fallback);}
function subscribeLocation(listener:()=>void){window.addEventListener('popstate',listener);return()=>window.removeEventListener('popstate',listener);}
export function useQuery(){return useSyncExternalStore(subscribeLocation,()=>window.location.search,()=>'');}
