import { useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Flower2, Plus, Sprout } from 'lucide-react';
import { prettyDate, todayISO } from './theme';

export type CalendarAssignment = {
  id: string;
  title: string;
  course: string;
  due: string;
  priority: 'High' | 'Medium' | 'Low';
  done: boolean;
};

type Props = {
  assignments: CalendarAssignment[];
  onToggle: (id: string) => void;
  onAdd: (date: string) => void;
};

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const toISO = (date: Date) => [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');

export default function CalendarView({ assignments, onToggle, onAdd }: Props) {
  const [month, setMonth] = useState(() => { const today = new Date(); return new Date(today.getFullYear(), today.getMonth(), 1); });
  const [selected, setSelected] = useState(todayISO);
  const currentDay = todayISO();

  const grid = useMemo(() => {
    const firstWeekday = (month.getDay()+6)%7;
    const totalDays = new Date(month.getFullYear(), month.getMonth()+1, 0).getDate();
    return [ ...Array.from({length:firstWeekday}, () => null), ...Array.from({length:totalDays}, (_, index) => toISO(new Date(month.getFullYear(), month.getMonth(), index+1))) ];
  }, [month]);
  const byDate = useMemo(() => {
    const map = new Map<string,CalendarAssignment[]>();
    for (const a of assignments) map.set(a.due, [...(map.get(a.due) ?? []),a]);
    return map;
  }, [assignments]);
  const chosen = [...(byDate.get(selected) ?? [])].sort((a,b)=>Number(a.done)-Number(b.done));
  const thisMonth = [...byDate.entries()].filter(([day]) => day.slice(0,7)===toISO(month).slice(0,7)).flatMap(([,tasks]) => tasks);

  const shiftMonth = (direction:number) => setMonth(prev => new Date(prev.getFullYear(),prev.getMonth()+direction,1));
  const goToday = () => { const now = new Date(); setMonth(new Date(now.getFullYear(),now.getMonth(),1));setSelected(todayISO()); };

  return <div className="garden-calendar-layout">
    <section className="garden-feature-panel garden-calendar-panel">
      <div className="garden-feature-heading">
        <div><p className="section-kicker">THE SEASONS OF YOUR SEMESTER</p><h2><Flower2 size={23}/> Your little calendar</h2><p>Every day is a chance to plant something good.</p></div>
        <div className="garden-month-nav">
          <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month"><ChevronLeft size={19}/></button>
          <strong>{month.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</strong>
          <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month"><ChevronRight size={19}/></button>
          <button type="button" className="garden-today" onClick={goToday}>Today</button>
        </div>
      </div>
      <div className="garden-weekdays">{weekdays.map(day => <span key={day}>{day}</span>)}</div>
      <div className="garden-calendar-grid">
        {grid.map((day,i) => !day ? <span key={'pad-'+i} className="garden-day-empty"/> : <button key={day} type="button" onClick={() => setSelected(day)} aria-pressed={selected===day} aria-label={`${prettyDate(day)}. ${(byDate.get(day) ?? []).length} assignments`} className={'garden-calendar-day'+(selected===day?' selected':'')+(day===currentDay?' is-today':'')}>
          <span className="garden-day-number">{Number(day.slice(-2))}</span>
          <span className="garden-day-tasks">{(byDate.get(day) ?? []).slice(0,2).map(a => <span key={a.id} className={'garden-day-pill '+(a.done?'complete':'')}>{a.done?'✓ ':''}{a.title}</span>)}{(byDate.get(day) ?? []).length>2 && <span className="garden-day-more">+{(byDate.get(day) ?? []).length-2} more</span>}</span>
          {(byDate.get(day) ?? []).length>0 && <span className="garden-day-flower" aria-hidden="true">✿</span>}
        </button>)}
      </div>
      <div className="garden-calendar-footer"><Sprout size={17}/><span>{thisMonth.filter(a => a.done).length} of {thisMonth.length} assignments completed this month</span><span className="garden-calendar-legend"><i/> Assignments</span></div>
    </section>
    <aside className="garden-feature-panel garden-day-panel">
      <div className="garden-day-aside-head"><span className="garden-day-stamp"><CalendarDays size={21}/></span><p className="section-kicker">A CLOSER LOOK</p><h2>{new Date(selected+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</h2><p>{chosen.length?`${chosen.length} little thing${chosen.length===1?'':'s'} planned for this day`:'A lovely day to begin something new.'}</p></div>
      <div className="garden-day-assignment-list">
        {chosen.length?chosen.map(a => <div className={'garden-day-assignment'+(a.done?' done':'')} key={a.id}>
          <button type="button" aria-label={a.done?'Mark incomplete':'Mark complete'} onClick={() => onToggle(a.id)} className={'garden-day-check'+(a.done?' checked':'')}>{a.done&&<Check size={14}/>}</button>
          <div><strong>{a.title}</strong><span>{a.course}</span></div>
          <span className={'garden-mini-priority '+a.priority.toLowerCase()}>{a.priority}</span>
        </div>):<div className="garden-empty-day"><span aria-hidden="true">🌷</span><strong>A little breathing room</strong><p>Nothing is due on this day. Enjoy the space.</p></div>}
      </div>
      <button type="button" className="garden-create-day" onClick={() => onAdd(selected)}><Plus size={17}/> Add assignment for this day <ArrowUpRight size={15}/></button>
      <p className="garden-sidebar-quote">“Great things grow from small beginnings.”</p>
    </aside>
  </div>;
}
