export const APP_NAME = 'StudyFlow';
export const STORAGE_PREFIX = 'isabel-studyflow-v1';
export function load<T>(key:string, fallback:T):T {
  try { const saved=localStorage.getItem(`${STORAGE_PREFIX}:${key}`); return saved ? JSON.parse(saved) as T : fallback; }
  catch { return fallback; }
}
export function save<T>(key:string, value:T):void {
  try { localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(value)); } catch { /* blocked storage: app remains usable in current tab */ }
}
export const uid=()=> typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const todayISO=()=> { const d=new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
export function offsetDate(days:number):string { const d=new Date(); d.setDate(d.getDate()+days); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); }
export function prettyDate(iso:string):string { const d=new Date(`${iso}T12:00:00`); return Number.isNaN(d.getTime()) ? 'No date' : d.toLocaleDateString('en-US',{month:'short',day:'numeric'}); }
