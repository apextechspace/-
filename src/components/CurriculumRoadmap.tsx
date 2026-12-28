import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, GraduationCap, Map, ScrollText } from 'lucide-react';
import { CURRICULUM, type PlannedText } from '../data/curriculum';
import type { MatnBook, StudentProgress } from '../types';

const colors = ['#254f41','#6b3d36','#2e4765','#6e4a28','#54426c','#326361','#3c4a49'];

const comparisons = [
  { id:'nawawi-1', title:'Intentions', b:'1', m:'1907a', prompt:'Compare the opening words in Arabic. Which details about migration appear in each account?' },
  { id:'nawawi-13', title:'Love for your brother', b:'13', m:'45a', prompt:'Compare the Arabic wording in both accounts. Which words are shared? Ask your teacher about any differences.' },
];

export function CurriculumRoadmap({books, progress, onStudy}: {books: MatnBook[]; progress: StudentProgress; onStudy:(stageId:string)=>void}) {
  const [active, setActive] = useState(1);
  const level = CURRICULUM.find(l=>l.level===active) ?? CURRICULUM[1];
  const ready = level.items.filter(item=>typeof item==='string' && books.some(b=>b.id===item)).length;
  const total = CURRICULUM.reduce((sum,l)=>sum+l.items.length,0);
  return <section className="roadmap" aria-label="Curriculum roadmap">
    <div className="roadmap-intro">
      <div><span className="roadmap-kicker"><Map size={15}/> Your learning journey</span><h3>From foundations to depth.</h3><p>A proposed pathway for steady memorization as reviewed material becomes available. The levels guide study; they do not replace the guidance of a qualified teacher.</p></div>
      <div className="roadmap-counts"><div><strong>{CURRICULUM.length}</strong><span>Study stages</span></div><div><strong>{total}</strong><span>Catalog entries</span></div><div><strong>{books.length}</strong><span>With study passages</span></div></div>
    </div>
    <div className="roadmap-levels" role="group" aria-label="Choose a curriculum level">
      {CURRICULUM.map(l=><button type="button" key={l.level} aria-pressed={active===l.level} onClick={()=>setActive(l.level)} className={'roadmap-level'+(active===l.level?' active':'')}><span className="roadmap-level-number">{l.level===0?'✦':String(l.level).padStart(2,'0')}</span><span className="roadmap-level-label">{l.name}</span><small>{l.focus}</small></button>)}
    </div>
    <div className="roadmap-current">
      <div><div className="roadmap-kicker"><GraduationCap size={16}/>{level.name}</div><h3>{level.focus}</h3><p className="roadmap-arabic" lang="ar" dir="rtl">{level.ar}</p><p className="roadmap-summary">{level.summary}</p></div>
      <div className="roadmap-current-count"><strong>{ready}/{level.items.length}</strong><span>titles with lessons</span></div>
    </div>
    {active===6 && <section className="comparison" aria-label="Guided source comparisons">
      <h3>Compare two narrations</h3>
      <p>Start with a passage from the Forty Hadith. Read both sources with your teacher and record differences in your notes. These exercises reuse your existing progress.</p>
      <div>{comparisons.map(c=><article key={c.id}>
        <strong>{c.title}</strong><p>{c.prompt}</p>
        <div><a target="_blank" rel="noreferrer" href={'https://sunnah.com/bukhari:'+c.b}>Bukhari {c.b} ↗</a>
        <a target="_blank" rel="noreferrer" href={'https://sunnah.com/muslim:'+c.m}>Muslim {c.m} ↗</a></div>
        <button className="roadmap-study" type="button" onClick={()=>onStudy(c.id)}>Study passage <ArrowRight size={14}/></button>
      </article>)}</div>
    </section>}
    <div className="roadmap-entries">
      {level.items.map((item,index)=>{
        const book=typeof item==='string'?books.find(b=>b.id===item):undefined;
        const planned=typeof item==='string'?undefined:item;
        const entry=book ?? planned;
        if(!entry)return null;
        const stage=book?.stages.find(s=>(progress.stageProgress[s.id]?.masteryLevel??0)<3)??book?.stages[0];
        const ref=planned as PlannedText|undefined;
        return <article className={'roadmap-entry'+(book?'':' roadmap-planned')} key={entry.id}>
          <div className="roadmap-mini-cover" style={{backgroundColor:colors[(level.level+index)%colors.length]}} aria-hidden="true"><span className="roadmap-mini-inner"><span lang="ar" dir="rtl">{entry.arabicTitle}</span><i/></span></div>
          <div className="roadmap-entry-info"><div className="roadmap-entry-status"><span className={book?'status-ready':'status-planned'}>{book?<BookOpen size={13}/>:<Clock3 size={13}/>} {book?'Study passages available':'Planned · awaiting review'}</span><span>{entry.discipline}</span></div><h4>{entry.title}</h4><p className="roadmap-entry-author">{entry.author}</p><p className="roadmap-entry-description">{entry.description}</p>
          {book&&stage ? <button type="button" className="roadmap-study" onClick={()=>onStudy(stage.id)}>{book.stages.length} {book.stages.length===1?'passage':'passages'} available · Study <ArrowRight size={14}/></button> : ref?.source ? <a href={ref.source} target="_blank" rel="noopener noreferrer" className="roadmap-source">{ref.sourceLabel??'View source reference'} <ArrowUpRight size={14}/></a>:<span className="roadmap-source"><ScrollText size={14}/> Content to be prepared</span>}
          </div></article>
      })}
    </div>
    <aside className="roadmap-note"><ScrollText size={20}/><div><strong>Early access · Scholarly review pending</strong><p>Planned titles are not yet learning modules. Arabic texts, translations, attributions and exercises will be checked before publication. Existing modules contain selected passages, not necessarily the entire book.</p></div></aside>
  </section>;
}
