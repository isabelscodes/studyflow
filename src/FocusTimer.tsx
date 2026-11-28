import { useEffect, useRef, useState } from 'react';
import { Coffee, Flower2, Pause, Play, RotateCcw, Sparkles, Sprout, Timer } from 'lucide-react';
import { load, save } from './theme';

type TimerMode = 'focus' | 'short' | 'long';
const MODES: Record<TimerMode,{label:string;seconds:number;message:string}> = {
  focus: {label:'Focus time',seconds:25*60,message:'A little focus can grow into something wonderful.'},
  short: {label:'Short break',seconds:5*60,message:'Rest is part of growing, too.'},
  long: {label:'Long break',seconds:15*60,message:'Enjoy a longer stroll through your thoughts.'},
};

export default function FocusTimer() {
  const [mode,setMode] = useState<TimerMode>('focus');
  const [seconds,setSeconds] = useState(MODES.focus.seconds);
  const [running,setRunning] = useState(false);
  const [sessions,setSessions] = useState<number>(() => load('focus-sessions',0));
  const [message,setMessage] = useState('');
  const endTime = useRef<number|null>(null);

  useEffect(() => save('focus-sessions',sessions),[sessions]);
  useEffect(() => {
    if (!running) return;
    const tick=() => {
      if (endTime.current===null) return;
      const remaining=Math.max(0,Math.ceil((endTime.current-Date.now())/1000));
      setSeconds(remaining);
      if (remaining===0) {
        endTime.current=null;
        setRunning(false);
        if (mode==='focus') setSessions(n=>n+1);
        setMessage(mode==='focus'?'Your focus flower bloomed! Take a lovely break.':'Break time is over. You can begin again whenever you feel ready.');
        setSeconds(MODES[mode].seconds);
      }
    };
    tick();
    const timer=window.setInterval(tick,500);
    return () => window.clearInterval(timer);
  },[running,mode]);

  function changeMode(next:TimerMode) {
    endTime.current=null;
    setRunning(false);setMode(next);setSeconds(MODES[next].seconds);setMessage('');
  }
  function playPause() {
    if (running) { endTime.current=null;setRunning(false); }
    else { endTime.current=Date.now()+seconds*1000;setRunning(true);setMessage(''); }
  }
  function reset() {endTime.current=null;setRunning(false);setSeconds(MODES[mode].seconds);setMessage('');}

  const pct=(MODES[mode].seconds-seconds)/MODES[mode].seconds*100;
  const time=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;

  return <div className="garden-focus-layout">
    <section className="garden-feature-panel garden-timer-panel">
      <div className="garden-feature-heading"><div><p className="section-kicker">A MOMENT TO YOURSELF</p><h2><Sprout size={24}/> Your focus nook</h2><p>Little pockets of peace for a big, beautiful brain.</p></div><span className="garden-timer-sun" aria-hidden="true">✷</span></div>
      <div className="garden-timer-tabs" role="group" aria-label="Timer duration">{(Object.keys(MODES) as TimerMode[]).map(key=><button type="button" key={key} aria-pressed={mode===key} className={mode===key?'active':''} onClick={()=>changeMode(key)}>{key==='focus'?<Timer size={16}/>:<Coffee size={16}/>} {MODES[key].label}</button>)}</div>
      <div className="garden-timer-grove" aria-label={`${time} remaining`}>
        <div className="garden-timer-ring" style={{background:`conic-gradient(#77aa82 ${pct}%, #e6efdf ${pct}%)`}}><div className="garden-timer-inner">
          <div className={'garden-timer-plant '+(running?'waving':'')} aria-hidden="true"><svg viewBox="0 0 140 100" role="img" aria-label="Growing plant"><path d="M70 85V43" stroke="#73987a" strokeWidth="5" strokeLinecap="round" fill="none"/><path d="M70 70C38 72 30 55 28 43c22-5 39 4 42 27Z" fill="#a8cca4"/><path d="M70 59c28 1 42-14 42-28-22-5-40 6-42 28Z" fill="#87b78b"/><circle cx="70" cy="34" r="13" fill="#efd69b"/><path d="M70 9c4 0 8 5 8 12 7-7 15-6 18-1 4 6 0 12-6 16 9 2 12 10 8 16-4 6-12 5-19 0-2 9-11 13-17 8-4-3-5-9-3-16-8 4-15 0-16-6-1-6 4-11 11-13-2-8 2-16 9-16 3 0 6 1 7 2Z" fill="#f6c9ae"/><circle cx="70" cy="34" r="9" fill="#e4ab68"/></svg></div>
          <span className="garden-timer-time" role="timer">{time}</span><span className="garden-timer-mode">{MODES[mode].label.toUpperCase()}</span>
        </div></div>
      </div>
      <p className="garden-timer-affirmation">{message||MODES[mode].message}</p>
      <div className="garden-timer-buttons"><button type="button" className="garden-timer-start" onClick={playPause}>{running?<Pause size={18} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}{running?'Pause session':'Start session'}</button><button type="button" className="garden-timer-reset" aria-label="Reset timer" onClick={reset}><RotateCcw size={19}/></button></div>
      <span className="garden-timer-hint">Your timer keeps ticking when you switch StudyFlow tabs. Keep this browser tab open.</span>
    </section>
    <aside className="garden-feature-panel garden-focus-aside">
      <div className="garden-feature-heading"><div><p className="section-kicker">YOUR GARDEN GROWS</p><h2>Focus flowers</h2><p>One flower for every finished focus session.</p></div><Flower2 size={26}/></div>
      <div className="garden-flower-count"><span>✿</span><strong>{sessions}</strong><small>focus sessions completed</small></div>
      <div className="garden-flower-bed" aria-label={`${sessions} focus sessions completed`}>{Array.from({length:Math.min(sessions,24)},(_,i)=><span key={i} className={'garden-bloom-symbol shade-'+i%3}>✿</span>)}{sessions===0&&<span className="garden-empty-bloom">Your first flower is waiting to grow 🌱</span>}</div>
      <div className="garden-focus-tip"><Sparkles size={19}/><div><strong>A gentle reminder</strong><p>Try 25 minutes of focus, then take a 5-minute break. Progress doesn't have to be rushed.</p></div></div>
    </aside>
  </div>;
}
