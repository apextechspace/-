import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, MapPin, X } from 'lucide-react';
import type { MatnBook, ScholarProfile } from '../types';
import { SCHOLAR_BIOGRAPHIES } from '../data/scholarBiographies';

export function ScholarDialog({scholar, books, onClose, onBrowse}: {scholar: ScholarProfile; books: MatnBook[]; onClose:()=>void; onBrowse:()=>void}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const body = SCHOLAR_BIOGRAPHIES[scholar.id];
  useEffect(()=>{
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return ()=>{if(dialog.open) dialog.close();};
  }, []);
  return (
    <dialog ref={dialogRef} className="scholar-dialog" aria-labelledby="scholar-dialog-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
      <div className="scholar-dialog-header">
        <button type="button" className="scholar-dialog-close" aria-label="Close scholar biography" onClick={onClose}><X size={21}/></button>
        <div className="scholar-profile-seal" aria-hidden="true"><span lang="ar" dir="rtl">العِلْم</span></div>
        <span className="small-label">The scholar · العالم</span>
        <h2 id="scholar-dialog-title">{scholar.name}</h2>
        <p lang="ar" dir="rtl">{scholar.arabicName}</p>
      </div>
      <div className="scholar-dialog-body">
        <div className="scholar-facts">
          <div><CalendarDays size={17}/><span>Born</span><strong>{body?.born ?? 'Not recorded'}</strong></div>
          <div><MapPin size={17}/><span>Birthplace / association</span><strong>{body?.birthplace ?? scholar.origin}</strong></div>
          <div><CalendarDays size={17}/><span>Died</span><strong>{body?.died ?? scholar.era}</strong></div>
        </div>
        {body && <><h3>Full name</h3><p>{body.fullName}</p></>}
        <h3>Life & scholarship</h3><p>{body?.story ?? scholar.bio}</p>
        {body && <><h3>Selected writings</h3><ul className="scholar-works">{body.works.map(work=><li key={work}><BookOpen size={15}/>{work}</li>)}</ul></>}
        <div className="scholar-library"><div><h3>Explore in Rusukh</h3><p>{books.length} {books.length===1?'text':'texts'} in this collection</p></div><button type="button" className="primary-action" onClick={onBrowse}>View texts <ArrowRight size={16}/></button></div>
        {body && <div className="scholar-sources"><h3>Biographical references</h3><a href={body.sourceUrl} target="_blank" rel="noreferrer noopener">{body.sourceName}<ArrowUpRight size={14}/></a>{body.source2 && <a href={body.source2} target="_blank" rel="noreferrer noopener">Additional reference<ArrowUpRight size={14}/></a>}<p>Dates are presented in Hijri and Gregorian years where documented.</p></div>}
      </div>
    </dialog>
  );
}
