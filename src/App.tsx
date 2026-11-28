import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRight, ArrowUpRight, BarChart3, BookOpen, BookOpenCheck, CalendarDays, Bot,
  Check, CheckCircle2, ChevronRight, Circle, Clock3, Flower2, GraduationCap,
  LayoutDashboard, ListTodo, Plus, Search, Sparkles, Layers, Trash2, WandSparkles,
} from 'lucide-react';
import { Shell, Metric, Modal } from './Shell';
import GardenScene from './GardenScene';
import CalendarView from './CalendarView';
import FocusTimer from './FocusTimer';
import Flashcards from './features/flashcards/Flashcards';
import AIAssistant from './features/ai/AIAssistant';
import { load, save, uid, todayISO, offsetDate, prettyDate } from './theme';

type Priority = 'High' | 'Medium' | 'Low';
type Assignment = { id: string; title: string; course: string; due: string; priority: Priority; done: boolean };
const seed: Assignment[] = [
  { id:'demo-1', title:'Research paper outline', course:'English Composition', due:offsetDate(2), priority:'High', done:false },
  { id:'demo-2', title:'Statistics problem set', course:'Applied Statistics', due:offsetDate(4), priority:'Medium', done:false },
  { id:'demo-3', title:'Database schema project', course:'Software Engineering', due:offsetDate(7), priority:'High', done:false },
  { id:'demo-4', title:'Weekly reading response', course:'English Composition', due:offsetDate(-1), priority:'Low', done:true },
  { id:'demo-5', title:'SQL query exercises', course:'Software Engineering', due:offsetDate(-2), priority:'Medium', done:true },
];
const nav = [
  { id:'overview', label:'Overview', icon:LayoutDashboard },
  { id:'assignments', label:'Assignments', icon:ListTodo },
  { id:'calendar', label:'Calendar', icon:CalendarDays },
  { id:'focus', label:'Focus nook', icon:Clock3 },
  { id:'courses', label:'Courses', icon:BookOpen },
  { id:'flashcards', label:'Flashcards', icon:Layers },
  { id:'insights', label:'Study insights', icon:BarChart3 },
  { id:'ai', label:'AI Assistant', icon:Bot },
];
const palette = ['mint','peach','lavender','blue'] as const;
function daysUntil(s:string) { return Math.round((new Date(s+'T12:00:00').getTime()-new Date(todayISO()+'T12:00:00').getTime())/86400000); }
function dueLabel(a:Assignment) {
  if (a.done) return 'Completed';
  const days=daysUntil(a.due);
  return days < 0 ? `${Math.abs(days)}d overdue` : days === 0 ? 'Due today' : days === 1 ? 'Tomorrow' : `${days}d left`;
}
function App() {
  const [view,setView] = useState('overview');
  // Keep the original storage key, so your existing assignments survive this redesign.
  const [items,setItems] = useState<Assignment[]>(() => load('assignments',seed));
  const [modal,setModal] = useState(false);
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('Upcoming');
  const [title,setTitle] = useState('');
  const [course,setCourse] = useState('');
  const [due,setDue] = useState(offsetDate(3));
  const [priority,setPriority] = useState<Priority>('Medium');
  useEffect(() => save('assignments',items),[items]);

  const courses = useMemo(() => Array.from(new Set(items.map(a => a.course))),[items]);
  const courseColors = useMemo(() => new Map(courses.map((c,i) => [c,palette[i % palette.length]])),[courses]);
  const done = items.filter(a => a.done).length;
  const open = items.filter(a => !a.done);
  const overdue = open.filter(a => daysUntil(a.due) < 0).length;
  const soon = open.filter(a => daysUntil(a.due) >= 0 && daysUntil(a.due) <= 7).length;
  const completion = items.length ? Math.round(done/items.length*100) : 0;
  const filtered = items.filter(a =>
    (filter === 'All' || (filter === 'Completed' ? a.done : !a.done)) &&
    [a.title,a.course].some(t => t.toLowerCase().includes(search.toLowerCase()))
  ).sort((a,b) => Number(a.done)-Number(b.done) || a.due.localeCompare(b.due));
  const nextTask = [...open].sort((a,b) => a.due.localeCompare(b.due))[0];

  function add(e:FormEvent) {
    e.preventDefault();
    if (!title.trim() || !course.trim()) return;
    setItems(p => [{id:uid(),title:title.trim(),course:course.trim(),due,priority,done:false}, ...p]);
    setTitle(''); setCourse(''); setDue(offsetDate(3)); setPriority('Medium');
    setModal(false); setFilter('All');
  }
  function toggle(id:string) { setItems(p => p.map(a => a.id === id ? {...a,done:!a.done} : a)); }
  function remove(id:string) { setItems(p => p.filter(a => a.id !== id)); }

  const taskPanel = <section className="panel task-panel">
    <div className="panel-head">
      <div><p className="section-kicker">TODAY’S LITTLE STEPS</p><h2>Your to-do garden <span className="heading-count">{open.length}</span></h2><p className="panel-sub">A little space for all the things on your mind.</p></div>
      <button className="text-action" type="button" onClick={() => { setView('assignments'); setFilter('All'); }}>See all <ArrowUpRight size={15}/></button>
    </div>
    <div className="toolbar">
      <div className="tabs" role="group" aria-label="Filter assignments">
        {['Upcoming','All','Completed'].map(f => <button type="button" key={f} className={'tab '+(filter === f ? 'active' : '')} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <label className="search"><Search size={16}/><input aria-label="Search assignments" placeholder="Search tasks" value={search} onChange={e => setSearch(e.target.value)}/></label>
    </div>
    <div className="task-list">
      {filtered.map(a => <article className={'task-row '+(a.done ? 'is-done' : '')} key={a.id}>
        <button className={'task-check '+(a.done ? 'checked' : '')} aria-label={a.done ? 'Mark incomplete' : 'Mark complete'} title={a.done ? 'Mark incomplete' : 'Mark complete'} onClick={() => toggle(a.id)}>
          {a.done ? <Check size={15} strokeWidth={3}/> : <Circle size={23} strokeWidth={1.5}/>}
        </button>
        <span className={'course-mark '+(courseColors.get(a.course) || 'lavender')}><BookOpen size={17} strokeWidth={1.8}/></span>
        <div className="task-main"><strong>{a.title}</strong><span>{a.course}</span></div>
        <div className={'task-date '+(!a.done && daysUntil(a.due) < 0 ? 'late' : '')}><CalendarDays size={14}/><span>{prettyDate(a.due)}</span><small>{dueLabel(a)}</small></div>
        <span className={'priority priority-'+a.priority.toLowerCase()}>{a.priority}</span>
        <button className="delete-task" aria-label="Delete assignment" title="Delete assignment" onClick={() => remove(a.id)}><Trash2 size={17}/></button>
      </article>)}
      {filtered.length === 0 && <div className="empty"><Sparkles size={26}/><strong>All clear here.</strong><span>Add a task or switch filters to see more.</span></div>}
    </div>
    <div className="panel-footer"><span><span className="status-dot"/>{open.length} tasks to go</span><button onClick={() => setModal(true)} type="button">Add a new task <Plus size={15}/></button></div>
  </section>;

  const coursePanel = <section className="panel course-panel">
    <div className="panel-head"><div><p className="section-kicker">GROW AT YOUR PACE</p><h2>Course progress</h2><p className="panel-sub">Every small effort takes root.</p></div><span className="panel-head-icon"><GraduationCap size={20}/></span></div>
    <div className="course-list">{courses.map((c,i) => {
      const group=items.filter(a => a.course === c), count=group.filter(a => a.done).length, pct=Math.round(count/group.length*100);
      return <div className="course-progress" key={c}>
        <div className="course-top"><span className={'course-dot '+palette[i%palette.length]}/><strong>{c}</strong><b>{pct}%</b></div>
        <div className="progress-track"><div className={'progress-fill '+palette[i%palette.length]} style={{width:pct+'%'}}/></div>
        <span className="course-small">{count} of {group.length} assignments done</span>
      </div>;
    })}{courses.length === 0 && <div className="empty">Courses show up after you add an assignment.</div>}</div>
  </section>;

  const weekPanel = <section className="panel week-panel">
    <div className="panel-head"><div><p className="section-kicker">WHAT’S GROWING NEXT</p><h2>Next 7 days</h2><p className="panel-sub">A peek at the week ahead.</p></div><span className="panel-head-icon"><CalendarDays size={19}/></span></div>
    <div className="week-bars">{Array.from({length:7},(_,i) => {
      const date=offsetDate(i), amount=open.filter(a => a.due === date).length;
      const name=new Date(date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short'}).slice(0,2);
      return <div className="week-day" key={date} title={`${amount} open assignments on ${prettyDate(date)}`}><span>{amount || ''}</span><div className={'week-bar '+(amount ? 'has-tasks' : '')} style={{height:(Math.max(9,Math.min(108,amount*42+9)))+'px'}}/><small>{name}</small></div>;
    })}</div>
  </section>;

  const titleByView:Record<string,string>={
    overview:'A gentle place to grow.',
    assignments:'One little step at a time.',
    courses:'Every subject has its season.',
    insights:'Look at how far you’ve grown.',
    calendar:'Let your days bloom.',
    flashcards:'Grow your knowledge, one card at a time.',
    focus:'Make a little room to focus.',
    ai:'Your personal study companion.',
  };
  return <Shell nav={nav} active={view} onNavigate={setView} brandIcon={Flower2} tip="You don’t have to bloom all at once. Even little steps count.">
    <div className="heading">
      <div><p className="eyebrow"><span className="eyebrow-line"/>YOUR LITTLE GREENHOUSE</p><h1>{titleByView[view]}</h1><p className="subhead">A soft landing for busy days, big dreams, and everything in between.</p></div>
      <button type="button" className="primary" onClick={() => setModal(true)}><Plus size={18}/> New assignment</button>
    </div>
    {view === 'overview' && <>
      <div className="hero-banner garden-hero">
        <div className="hero-copy">
          <span className="hero-kicker"><Flower2 size={15}/> A LITTLE DAILY MAGIC</span>
          <h2>Slow mornings,<br/><em>beautiful progress.</em></h2>
          <p>Plant a little effort today. Watch it bloom tomorrow.</p>
          <button className="hero-button" onClick={() => setView('assignments')}>Visit my tasks <ArrowRight size={16}/></button>
        </div>
        <div className="hero-art garden-art" aria-hidden="true">
          <GardenScene progress={completion}/>
          <div className="garden-progress"><span className="garden-progress-flower">✿</span><strong>{completion}%</strong><span>your garden is blooming</span></div>
        </div>
      </div>
      <div className="garden-new-features"><button className="garden-feature-link" type="button" onClick={() => setView('calendar')}><CalendarDays size={18}/> Open my calendar <span>See what's coming</span></button><button className="garden-feature-link" type="button" onClick={() => setView('focus')}><Clock3 size={18}/> Visit my focus nook <span>25 minutes of peace</span></button></div>
      <div className="metrics"><Metric label="Total assignments" value={items.length} foot="Across all classes" icon={BookOpenCheck} tone="mint"/><Metric label="Due this week" value={soon} foot="In the next 7 days" icon={Clock3} tone="peach"/><Metric label="Completed" value={done} foot="Every petal counts" icon={CheckCircle2} tone="mint"/><Metric label="Overall progress" value={completion+'%'} foot={overdue ? `${overdue} overdue to revisit` : 'Keep growing, little by little'} icon={WandSparkles} tone="blue"/></div>
      {nextTask && <div className="focus-strip"><div className="focus-icon"><Flower2 size={18}/></div><div><span>UP NEXT</span><strong>{nextTask.title}</strong><small>{nextTask.course} · {prettyDate(nextTask.due)}</small></div><button onClick={() => setView('assignments')}>Let's do it <ChevronRight size={16}/></button></div>}
      <div className="layout-two">{taskPanel}<div className="right-panels">{coursePanel}{weekPanel}</div></div>
    </>}
    {view === 'calendar' && <CalendarView assignments={items} onToggle={toggle} onAdd={(date) => {setDue(date);setModal(true);}}/>}
    {view === 'flashcards' && <Flashcards />}
    {view === 'ai' && <AIAssistant />}
    <div style={{display:view === 'focus' ? 'block' : 'none'}}><FocusTimer/></div>
    {view === 'assignments' && <><div className="metrics"><Metric label="Open tasks" value={open.length} foot="Ready to tackle" icon={ListTodo}/><Metric label="Due this week" value={soon} foot="In the next 7 days" icon={Clock3} tone="peach"/><Metric label="Overdue" value={overdue} foot="Need attention" icon={CalendarDays} tone="blue"/><Metric label="Completed" value={done} foot="Already behind you" icon={CheckCircle2} tone="mint"/></div>{taskPanel}</>}
    {view === 'courses' && <div className="course-cards">{courses.map((c,i) => {
      const group=items.filter(a => a.course === c), count=group.filter(a => a.done).length, pct=Math.round(count/group.length*100);
      return <div className="panel course-detail" key={c}><span className={'course-mark big '+palette[i%palette.length]}><GraduationCap size={23}/></span><h2>{c}</h2><p>{group.length} assignments · {count} completed</p><div className="course-top"><span>Course completion</span><b>{pct}%</b></div><div className="progress-track"><div className={'progress-fill '+palette[i%palette.length]} style={{width:pct+'%'}}/></div><button onClick={() => {setView('assignments');setSearch(c);setFilter('All');}}>View assignments <ArrowUpRight size={15}/></button></div>;
    })}{courses.length===0 && <div className="empty">Add your first assignment to create a course.</div>}</div>}
    {view === 'insights' && <><div className="metrics"><Metric label="Completion rate" value={completion+'%'} foot="All assignments" icon={CheckCircle2}/><Metric label="Total courses" value={courses.length} foot="In your workspace" icon={GraduationCap} tone="mint"/><Metric label="Open tasks" value={open.length} foot="In progress" icon={Clock3} tone="peach"/><Metric label="Overdue" value={overdue} foot="Past the deadline" icon={CalendarDays} tone="blue"/></div><div className="insights-grid">{weekPanel}{coursePanel}</div></>}
    {modal && <Modal title="Add an assignment" onClose={() => setModal(false)}><form onSubmit={add}>
      <div className="field"><label htmlFor="task-title">Assignment name</label><input autoFocus required id="task-title" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Finish my final presentation" maxLength={120}/></div>
      <div className="field"><label htmlFor="course">Course</label><input required id="course" list="course-suggestions" value={course} onChange={e=>setCourse(e.target.value)} placeholder="e.g. Software Engineering" maxLength={80}/><datalist id="course-suggestions">{courses.map(c=><option value={c} key={c}/>)}</datalist></div>
      <div className="form-grid"><div className="field"><label htmlFor="due">Due date</label><input required id="due" type="date" value={due} onChange={e=>setDue(e.target.value)}/></div><div className="field"><label htmlFor="priority">Priority</label><select id="priority" value={priority} onChange={e=>setPriority(e.target.value as Priority)}><option>Low</option><option>Medium</option><option>High</option></select></div></div>
      <div className="form-footer"><button type="button" className="secondary" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="primary"><Plus size={17}/> Save assignment</button></div>
    </form></Modal>}
  </Shell>;
}
export default App;
