import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, BookOpen, Copy, Heart, Moon, Sun, X } from 'lucide-react';
import { BRAND } from '../brand';
import type { ActiveRoute } from '../types';

interface Props { passage?:string; navigate: (route: ActiveRoute) => void; darkMode: boolean; toggleTheme: () => void; signedIn: boolean; synced: boolean; }
export function SiteFooter({passage,navigate,darkMode,toggleTheme,signedIn,synced}:Props) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [section,setSection]=useState<'feedback'|'about'|'privacy'>('feedback');
  const [kind,setKind]=useState('Book request'),[message,setMessage]=useState(''),[copyStatus,setCopyStatus]=useState('');
  function open(next:typeof section){setSection(next);setCopyStatus('');dialog.current?.showModal();}
  const context=kind==='Text correction' && passage ? passage : '';
  const report=['Rusukh feedback — '+kind,context,message.trim()].filter(Boolean).join('\n');
  async function copy(e:FormEvent<HTMLFormElement>){e.preventDefault();if(!message.trim()){setCopyStatus('Please enter your feedback.');return;}try{await navigator.clipboard.writeText(report);setCopyStatus('Copied. Share the message with the Rusukh team through your usual contact channel.');}catch{setCopyStatus('Clipboard access is unavailable. Select and copy your message manually.');}}
  const nav=(route:ActiveRoute,label:string)=><button type="button" onClick={()=>navigate(route)}>{label}</button>;
  return <footer className="rusukh-footer sanctuary-footer">
    <div className="footer-main">
      <div className="footer-identity">
        <div className="footer-logo"><span lang="ar" dir="rtl">{BRAND.arabic}</span><div><strong>{BRAND.name}</strong><small>Rooted in Knowledge</small></div></div>
        <p>Learn, memorize and revisit the classical texts of Islam, one passage at a time.</p>
        <div className="footer-mission"><Heart size={15}/> A product of <strong>KTYRA TECHNOLOGIES</strong> — for the Ummah.</div>
      </div>
      <div className="footer-links"><h2>Study</h2>{nav('library','Classical library')}{nav('practice','Memorization')}{nav('review','Spaced revision')}{nav('progress','My progress')}</div>
      <div className="footer-links"><h2>Community</h2>{nav('classroom','Halaqat')}{nav('classroom',signedIn?'My account':'Create an account')}<button onClick={()=>{setKind('Book request');open('feedback')}}>Suggest a book <ArrowUpRight size={13}/></button><button onClick={()=>{setKind('Text correction');open('feedback')}}>Report a correction <ArrowUpRight size={13}/></button></div>
      <div className="footer-links"><h2>About Rusukh</h2><button onClick={()=>open('about')}>Our purpose & sources</button><button onClick={()=>open('privacy')}>Privacy & study data</button><a href="https://ktyra.com/" target="_blank" rel="noreferrer">KTYRA Technologies <ArrowUpRight size={13}/></a><button onClick={toggleTheme}>{darkMode?<Sun size={15}/>:<Moon size={15}/>} {darkMode?'Light mode':'Evening mode'}</button></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} KTYRA Technologies</span><span><BookOpen size={15}/> {synced?'Progress synced to your account':'Progress saved on this device'} · Study aids pending scholarly review</span></div>
    <dialog ref={dialog} className="footer-dialog" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="footer-dialog-inner"><button className="footer-dialog-close" onClick={()=>dialog.current?.close()} aria-label="Close"><X size={22}/></button>
      {section==='about'?<><h2>About Rusukh</h2><p>Rusukh is a KTYRA Technologies initiative for students of knowledge, created to support structured reading, memorization and revision of classical Islamic texts.</p><p>Original texts and sources are linked where available. Translations, exercises and curriculum placements are editorial study aids awaiting scholarly review; they are not a substitute for a qualified teacher. Some books contain selected passages rather than the complete text.</p></>:section==='privacy'?<><h2>Privacy & study data</h2><p>The homepage shows total visits since 29 December 2026. A 30-minute cookie helps prevent counting refreshes. The counter stores a total without names, IP addresses or visitor IDs. Visits can include returning readers.</p><p>Guest study progress and preferences are stored in your browser. An account, when available, also saves account progress with our database provider. Your notes are private to your account; study circle members may see your display name and study totals, not your email or personal notes.</p><p>Do not include sensitive personal information in notes, circle announcements or feedback. If you share a device, sign out when you finish. Feedback copied here is not transmitted automatically.</p></>:<><h2>Help us improve Rusukh</h2><p>Suggest a book, report a textual correction, or share an idea. Choose who receives your message. Nothing is sent automatically.</p><form className="account-form" onSubmit={copy}><label>Feedback type<select value={kind} onChange={e=>{setKind(e.target.value); setCopyStatus('')}}><option>Book request</option><option>Text correction</option><option>Feature suggestion</option><option>Technical issue</option></select></label>{context&&<p className="account-notice">{context}</p>}<label>Details<textarea dir="auto" required rows={5} maxLength={1500} value={message} onChange={e=>{setMessage(e.target.value);setCopyStatus('')}} placeholder="For a correction, include the book, passage and source." /></label><button className="account-submit" type="submit"><Copy size={17}/> Copy feedback</button>{typeof navigator.share==='function'&&<button className="account-submit" type="button" disabled={!message.trim()} onClick={async()=>{try{await navigator.share({text:report})}catch(error){if((error as Error).name!=='AbortError')setCopyStatus('Sharing unavailable. Please copy your feedback.')}}}>Share feedback</button>}{copyStatus&&<p role="status" className="account-notice">{copyStatus}</p>}</form></>}
      </div>
    </dialog>
  </footer>;
}
