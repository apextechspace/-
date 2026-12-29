import { useEffect, useMemo, useState } from 'react';
import { Users, ArrowDown, ArrowRight, BookOpen, ChevronDown, ChevronUp, Flame, GraduationCap, Search, Star, Target, Trophy, X, RotateCcw } from 'lucide-react';
import { findScholarById, MUSTAWA_LABELS, SCHOLARS } from '../data/scholars';
import { Discipline, MatnBook, MustawaLevel, PracticeMode, StudentProgress } from '../types';
import { getOrCreateStageProgress, getRankInfo, getTodayKey } from '../utils/progress';
import { BookEdition } from './BookEdition';
import { ScholarDialog } from './ScholarDialog';
import { CurriculumRoadmap } from './CurriculumRoadmap';

function searchKey(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/\p{M}|ـ/gu, '')
    .replace(/ٱ/g,'ا').replace(/ى/g,'ي').replace(/[’'‘ʼʿʾ]/g,'')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

let visitRequest: Promise<number> | undefined;
function VisitCount() {
  const [total,setTotal]=useState(0);
  useEffect(()=>{
    let active=true;
    const show=()=>{
      if(document.visibilityState!=='visible') return;
      document.removeEventListener('visibilitychange',show);
      visitRequest ??= fetch('/api/visits',{method:'POST',headers:{'X-Rusukh-Page':'library'}})
        .then(async response=>{
          if(!response.ok) throw Error();
          return (await response.json()).total;
        }).catch(()=>{visitRequest=undefined;return 0;});
      visitRequest.then(n=>{if(active && Number.isSafeInteger(n))setTotal(n)});
    };
    document.addEventListener('visibilitychange',show);
    show();
    return ()=>{active=false;document.removeEventListener('visibilitychange',show)};
  },[]);
  return total>0 ? <span title="Homepage visits since 29 December 2026. Repeat visits within 30 minutes usually count once."><Users size={15} aria-hidden="true"/>{total.toLocaleString('en-NG')} {total===1?'visit':'visits'}</span> : null;
}

interface LibraryViewProps {
  books: MatnBook[];
  progress: StudentProgress;
  dueCount: number;
  onStartStage: (stageId: string, mode?: PracticeMode) => void;
  onOpenReview: () => void;
}

export function LibraryView({
  books,
  progress,
  dueCount,
  onStartStage,
  onOpenReview,
}: LibraryViewProps) {
  const rank = getRankInfo(progress.totalXp);
  const todayKey = getTodayKey();
  const todayXp = progress.activityLog[todayKey]?.xpEarned ?? 0;

  const totalStages = books.reduce((sum, b) => sum + b.stages.length, 0);
  const masteredStages = books.reduce(
    (sum, b) =>
      sum +
      b.stages.filter((s) => (progress.stageProgress[s.id]?.masteryLevel ?? 0) >= 3)
        .length,
    0
  );

  // Pick the first unmastered stage for seamless continuation
  const nextStage =
    books
      .flatMap((b) => b.stages)
      .find((s) => (progress.stageProgress[s.id]?.masteryLevel ?? 0) < 3) ??
    books[0].stages[0];

  const [profileId, setProfileId] = useState<string | null>(null);
  const profile = profileId ? findScholarById(profileId) : undefined;
  const [browseMode, setBrowseMode] = useState<'curriculum' | 'scholars' | 'path'>('curriculum');
  const [selectedLevel, setSelectedLevel] = useState<'All' | MustawaLevel>('All');
  const [selectedDiscipline, setSelectedDiscipline] = useState<'All' | Discipline>('All');
  const [selectedScholarId, setSelectedScholarId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedBooks, setExpandedBooks] = useState<Record<string, boolean>>({});
  const nextBook = books.find((book) => book.stages.some((stage) => stage.id === nextStage.id)) ?? books[0];
  const dailyPct = Math.min(100, Math.round(todayXp / Math.max(1, progress.dailyGoalXp) * 100));
  const masteryPct = Math.round(masteredStages / Math.max(1, totalStages) * 100);

  const disciplines: ('All' | Discipline)[] = ['All', 'Aqidah', 'Hadith', 'Grammar', 'Adab', 'Fiqh', 'Tajwid', 'Usul al-Fiqh', 'Inheritance'];
  const levels: ('All' | MustawaLevel)[] = ['All', 0, 1, 2, 3, 4, 5, 6];

  const activeScholar = selectedScholarId ? findScholarById(selectedScholarId) : null;

  const filteredBooks = useMemo(() => {
    const q = searchKey(searchQuery);
    return books
      .filter((b) => selectedLevel === 'All' || b.mustawa === selectedLevel)
      .filter((b) => selectedDiscipline === 'All' || b.discipline === selectedDiscipline)
      .filter((b) => !selectedScholarId || b.scholarId === selectedScholarId)
      .map((book) => {
        if (!q) return book;
        const bookMatches =
          searchKey(book.title).includes(q) ||
          searchKey(book.arabicTitle).includes(q) ||
          searchKey(book.author).includes(q) ||
          searchKey(book.authorArabic).includes(q) ||
          searchKey(book.discipline).includes(q);
        if (bookMatches) return book;
        const matchingStages = book.stages.filter(
          (s) =>
            searchKey(s.title).includes(q) ||
            searchKey(s.arabicTitle).includes(q) ||
            searchKey(s.summary).includes(q) || searchKey(s.arabicText).includes(q) || searchKey(s.englishTranslation).includes(q)
        );
        return matchingStages.length > 0 ? { ...book, stages: matchingStages } : null;
      })
      .filter((b): b is MatnBook => b !== null);
  }, [books, selectedLevel, selectedDiscipline, selectedScholarId, searchQuery]);

  const filteredScholars = useMemo(() => {
    const q = searchKey(searchQuery);
    return SCHOLARS.filter((s) => {
      if (selectedDiscipline !== 'All' && !s.disciplines.includes(selectedDiscipline)) {
        return false;
      }
      if (!q) return true;
      return (
        searchKey(s.name).includes(q) ||
        searchKey(s.arabicName).includes(q) ||
        searchKey(s.origin).includes(q) ||
        searchKey(s.bio).includes(q)
      );
    });
  }, [selectedDiscipline, searchQuery]);

  const handleBrowseScholar = (scholarId: string) => {
    setSelectedScholarId(scholarId);
    setSelectedLevel('All');
    setSelectedDiscipline('All');
    setSearchQuery('');
    setBrowseMode('curriculum');
    const heading = document.getElementById('library-heading');
    if (heading) {
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearAllFilters = () => {
    setSelectedLevel('All');
    setSelectedDiscipline('All');
    setSelectedScholarId(null);
    setSearchQuery('');
  };

  const hasFilters =
    selectedLevel !== 'All' ||
    selectedDiscipline !== 'All' ||
    selectedScholarId !== null ||
    searchQuery.trim().length > 0;


  return (
    <div className="library-page">
      <section className="library-hero" aria-labelledby="hero-title">
        <div className="hero-photo" aria-hidden="true">
          <img src="/images/rusukh-sanctuary.webp" alt="" fetchPriority="high" />
          <div className="hero-veil" />
        </div>
        <div className="hero-content">
          <div className="hero-kicker"><span className="hero-kicker-dot"/> <span>A product of <strong>KTYRA TECHNOLOGIES</strong> — for the Ummah</span></div>
          <h1 id="hero-title">Knowledge,<br/><em>rooted in memory.</em></h1>
          <p>Read, memorize and revisit the classical texts of Islam. Follow a guided path from foundational knowledge to advanced study, one passage at a time.</p>
          <div className="hero-buttons">
            <button type="button" className="gold-action" onClick={() => onStartStage(nextStage.id, 'study')}>
              <span>{progress.totalXp > 0 ? 'Continue learning' : 'Begin your journey'}</span><ArrowRight size={19} aria-hidden="true" />
            </button>
            <button type="button" className="hero-quiet-action" onClick={() => {setBrowseMode('path'); document.getElementById('library-heading')?.scrollIntoView({behavior:'smooth',block:'start'});}}>
              Explore study path <ArrowDown size={16} aria-hidden="true"/>
            </button>
          </div>
          <div className="hero-meta">
            <span><BookOpen size={15}/>{books.length} study collections</span><span><GraduationCap size={16}/>6-level study path</span><span><RotateCcw size={15}/>Spaced review</span><VisitCount/>
          </div>
        </div>
      </section>

      <section className="journey-strip" aria-label="Study summary">
        <div className="journey-card journey-rank">
          <span className="journey-icon"><Trophy size={20} strokeWidth={1.65}/></span>
          <div><span className="journey-label">Your rank</span><strong>{rank.title}</strong><span className="journey-sub">{progress.totalXp.toLocaleString()} XP earned</span></div>
        </div>
        <div className="journey-card">
          <span className="journey-icon"><Target size={20} strokeWidth={1.65}/></span>
          <div><span className="journey-label">Daily goal</span><strong>{todayXp}<span className="journey-denom"> / {progress.dailyGoalXp} XP</span></strong><div className="journey-meter" role="progressbar" aria-label="Daily XP" aria-valuenow={dailyPct} aria-valuemin={0} aria-valuemax={100}><span style={{width: dailyPct + '%'}}/></div></div>
        </div>
        <div className="journey-card">
          <span className="journey-icon fire"><Flame size={20} strokeWidth={1.6}/></span>
          <div><span className="journey-label">Daily streak</span><strong>{progress.streakDays} <span className="journey-denom">{progress.streakDays === 1 ? 'day' : 'days'}</span></strong><span className="journey-sub">{progress.streakDays > 0 ? 'Keep your rhythm' : 'Build your rhythm'}</span></div>
        </div>
        <button type="button" className="journey-card journey-review" onClick={onOpenReview}>
          <span className="journey-icon"><RotateCcw size={20} strokeWidth={1.65}/></span>
          <div><span className="journey-label">Ready for review</span><strong>{dueCount} <span className="journey-denom">{dueCount === 1 ? 'passage' : 'passages'}</span></strong><span className="journey-sub">Open review <ArrowRight size={12}/></span></div>
        </button>
      </section>

      <section className="next-study" aria-label="Your study path">
        <div className="next-study-copy">
          <span className="next-study-icon"><BookOpen size={23} strokeWidth={1.5}/></span>
          <div><span className="small-label">YOUR NEXT PASSAGE</span><h2>{nextStage.title}</h2><p>{nextBook.title} · {nextStage.estimatedMinutes} min</p></div>
        </div>
        <div className="next-study-progress"><span>Overall mastery <strong>{masteredStages}/{totalStages}</strong></span><div className="journey-meter" role="progressbar" aria-label="Overall mastery" aria-valuenow={masteryPct} aria-valuemin={0} aria-valuemax={100}><span style={{width: masteryPct + '%'}}/></div></div>
        <button type="button" className="primary-action" onClick={() => onStartStage(nextStage.id, 'study')}>Start study <ArrowRight size={17}/></button>
      </section>

      <section className="curriculum-section" aria-labelledby="library-heading">
        <div className="section-heading">
          <div>
            <p className="small-label">THE CURRICULUM · <span lang="ar" dir="rtl">المتون العلمية</span></p>
            <h2 id="library-heading">{browseMode === 'curriculum' ? 'The classical library' : browseMode === 'path' ? 'Your study path' : 'Scholars of the texts'}</h2>
            <p>{browseMode === 'curriculum' ? 'Early access · Selected passages across all six levels. Study with a teacher while scholarly review continues.' : browseMode === 'path' ? 'A progressive curriculum, from the preparatory stage through advanced hadith study.' : 'Meet the scholars behind the texts and discover their lives and works.'}</p>
          </div>
          <div className="view-switch" role="tablist" aria-label="Browse mode">
            <button type="button" role="tab" aria-selected={browseMode==='path'} className={browseMode==='path'?'selected':''} onClick={()=>setBrowseMode('path')}><GraduationCap size={16}/>Study path</button>
            <button type="button" role="tab" aria-selected={browseMode==='curriculum'} className={browseMode==='curriculum'?'selected':''} onClick={()=>setBrowseMode('curriculum')}><BookOpen size={16}/>Texts <span>{books.length}</span></button>
            <button type="button" role="tab" aria-selected={browseMode==='scholars'} className={browseMode==='scholars'?'selected':''} onClick={()=>setBrowseMode('scholars')}><GraduationCap size={16}/>Scholars <span>{SCHOLARS.length}</span></button>
          </div>
        </div>

        {browseMode!=='path' && <div className="library-controls">
          <div className="control-top">
            <div className="discipline-filters" role="tablist" aria-label="Filter by discipline">
              {disciplines.map((d)=><button key={d} type="button" role="tab" aria-selected={selectedDiscipline===d} className={selectedDiscipline===d?'selected':''} onClick={()=>setSelectedDiscipline(d)}>{d === 'All' ? 'All disciplines' : d}</button>)}
            </div>
            <div className="search-field"><Search size={19} strokeWidth={1.7} aria-hidden="true"/><input type="search" dir="auto" aria-label="Search library" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} placeholder={browseMode==='curriculum'?'Search books, authors, passages…':'Search scholars…'}/>{searchQuery && <button aria-label="Clear search" type="button" onClick={()=>setSearchQuery('')}><X size={16}/></button>}</div>
          </div>
          {browseMode==='curriculum' && <div className="levels-line" role="group" aria-label="Filter by Mustawa level">
            <span className="level-label">Study level</span>
            <div className="level-filters">{levels.map(lvl=><button key={String(lvl)} type="button" aria-pressed={selectedLevel===lvl} className={selectedLevel===lvl?'selected':''} onClick={()=>setSelectedLevel(lvl)}>{lvl==='All'?'All levels':MUSTAWA_LABELS[lvl].en}</button>)}</div>
          </div>}
          {(hasFilters || activeScholar) && <div className="filter-summary"><span>{activeScholar ? 'Works by '+activeScholar.name : browseMode==='curriculum' ? filteredBooks.length+(filteredBooks.length===1?' matching text':' matching texts') : filteredScholars.length+(filteredScholars.length===1?' matching scholar':' matching scholars')}</span><button type="button" onClick={clearAllFilters}><X size={13}/> Clear filters</button></div>}
        </div>}

        {browseMode==='path' ? <CurriculumRoadmap books={books} progress={progress} onStudy={(stageId)=>onStartStage(stageId,'study')}/> : browseMode==='scholars' ? (
          filteredScholars.length===0 ? <div className="empty-library"><GraduationCap size={34}/><h3>No scholars found</h3><p>Try changing your search or filters.</p><button type="button" className="primary-action" onClick={clearAllFilters}>Clear filters</button></div> :
          <div className="scholar-grid">
            {filteredScholars.map((scholar)=>{
              const scholarBooks=books.filter(b=>b.scholarId===scholar.id);
              return <article key={scholar.id} className="scholar-card">
                <div className="scholar-emblem"><span lang="ar" dir="rtl">{scholar.arabicName.split(' ').slice(0,2).join(' ')}</span></div>
                <p className="small-label">{scholar.era} · {scholar.origin}</p><h3>{scholar.name}</h3>
                <p className="scholar-arabic" lang="ar" dir="rtl">{scholar.arabicName}</p><p className="scholar-bio">{scholar.bio}</p>
                <div className="scholar-actions"><button type="button" className="scholar-profile-link" onClick={()=>setProfileId(scholar.id)}>Read biography <ArrowRight size={15}/></button><button type="button" onClick={()=>handleBrowseScholar(scholar.id)}>{scholarBooks.length} {scholarBooks.length===1?'text':'texts'}</button></div>
              </article>
            })}
          </div>
        ) : filteredBooks.length===0 ? <div className="empty-library"><BookOpen size={34}/><h3>No matching texts</h3><p>Try a different keyword or level.</p><button type="button" className="primary-action" onClick={clearAllFilters}>Clear filters</button></div> : (
          <div className="book-grid">
            {filteredBooks.map((matchingBook)=>{
              // Calculate mastery using the full book, even when search matches only one passage.
              const book=books.find(b=>b.id===matchingBook.id) ?? matchingBook;
              const completedCount=book.stages.filter(s=>(progress.stageProgress[s.id]?.masteryLevel??0)>=3).length;
              const earned=book.stages.reduce((sum,s)=>sum+(progress.stageProgress[s.id]?.masteryLevel??0),0);
              const pct=Math.round(earned / Math.max(1,book.stages.length*3)*100);
              const isExpanded=expandedBooks[book.id] ?? Boolean(searchQuery.trim() && matchingBook.stages.length!==book.stages.length);
              const listedStages=matchingBook.stages;
              const firstStage=listedStages.find(s=>(progress.stageProgress[s.id]?.masteryLevel??0)<3) ?? listedStages[0];
              return <article className="book-card" key={book.id}>
                <BookEdition book={book}/>
                <div className="book-info">
                  <div className="book-text"><h3>{book.title}</h3>{book.scholarId?<button type="button" className="author-link" onClick={()=>setProfileId(book.scholarId)}>{book.author}<ArrowRight size={13} aria-hidden="true"/></button>:<span className="author-link">{book.author}</span>}<p className="book-description">{book.description}</p></div>
                  <div className="book-progress"><div className="book-progress-info"><span>{completedCount}/{book.stages.length} mastered</span><strong>{pct}%</strong></div><div className="journey-meter" role="progressbar" aria-label={book.title+' mastery'} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><span style={{width:pct+'%'}}/></div></div>
                  <div className="book-actions">
                    <button type="button" className="book-start" onClick={()=>onStartStage(firstStage.id,'study')}>{completedCount>0?'Continue':'Start study'}<ArrowRight size={16}/></button>
                    <button type="button" className="book-expand" aria-expanded={isExpanded} onClick={()=>setExpandedBooks(old=>({...old,[book.id]:!isExpanded}))}>{listedStages.length} {listedStages.length===1?'passage':'passages'}{isExpanded?<ChevronUp size={15}/>:<ChevronDown size={15}/>}</button>
                  </div>
                  {isExpanded && <div className="passage-list">{listedStages.map(stage=>{
                    const sp=getOrCreateStageProgress(progress,stage.id,book.id);
                    return <button key={stage.id} type="button" className="passage-button" onClick={()=>onStartStage(stage.id,'study')}>
                      <span className="passage-number">{String(stage.number).padStart(2,'0')}</span><span className="passage-title">{stage.title}<small>{stage.estimatedMinutes} min · {sp.masteryLevel}/3 mastered</small></span><Star size={14} fill={sp.masteryLevel===3?'currentColor':'none'}/><ArrowRight size={15}/>
                    </button>
                  })}</div>}
                </div>
              </article>
            })}
          </div>
        )}
      </section>
      {profile && <ScholarDialog key={profile.id} scholar={profile} books={books.filter(b=>b.scholarId===profile.id)} onClose={()=>setProfileId(null)} onBrowse={()=>{setProfileId(null);handleBrowseScholar(profile.id);}}/>}
    </div>
  );
}
