import { useState, type CSSProperties } from 'react';
import { RotateCw, BookOpen } from 'lucide-react';
import type { BookId, MatnBook } from '../types';

const BINDINGS: Record<BookId, { leather: string; dark: string; foil: string; shelf: string }> = {
  'daily-adhkar-adab': { leather:'#40596a', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'al-waraqat': { leather:'#6c4034', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'unwan-al-hikam': { leather:'#255345', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'al-rahbiyyah': { leather:'#524265', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'zad-al-mustaqni': { leather:'#40596a', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'sahihayn-agreed': { leather:'#6c4034', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'bukhari-afrad': { leather:'#255345', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'muslim-afrad': { leather:'#524265', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'zawaid-hadith': { leather:'#40596a', dark:'#17282a', foil:'#f1d49c', shelf:'#d2c9b6' },
  'ta-iyyat-al-ilbiri': { leather:'#526046', dark:'#25301e', foil:'#eddaa5', shelf:'#c8cdb6' },
  'tuhfat-al-atfal': { leather:'#255c65', dark:'#123139', foil:'#f0d6a0', shelf:'#b7d0c9' },
  'shurut-al-salah': { leather:'#695644', dark:'#33291e', foil:'#efd3a4', shelf:'#d9c8ad' },
  'usul-al-thalatha': { leather:'#285341', dark:'#112c23', foil:'#efcf8b', shelf:'#b5c4ab' },
  'qawaid-al-arba': { leather:'#6e3734', dark:'#381714', foil:'#efcb96', shelf:'#d5b5a3' },
  'nawawi-forty': { leather:'#233d5a', dark:'#142237', foil:'#efd4a6', shelf:'#b0c0cc' },
  'nawaqid-al-islam': { leather:'#6b4a27', dark:'#382818', foil:'#f0ca7d', shelf:'#d2be9e' },
  'ajurrumiyyah': { leather:'#304f70', dark:'#172d42', foil:'#e2d0a2', shelf:'#a8bac8' },
  'hilyat-talib-al-ilm': { leather:'#775243', dark:'#3e271e', foil:'#f1d19f', shelf:'#d5bfae' },
  'kitab-al-tawhid': { leather:'#1c423c', dark:'#0e2927', foil:'#d6c590', shelf:'#a5bcb4' },
  'bayquniyyah': { leather:'#5b456b', dark:'#2c2239', foil:'#ead2a4', shelf:'#c4b8cd' },
  'qatr-al-nada': { leather:'#28696b', dark:'#173c40', foil:'#dfd8ad', shelf:'#b4d0cf' },
  'wasitiyyah': { leather:'#4c4b2e', dark:'#282717', foil:'#edc984', shelf:'#c8c3a3' },
  'bulugh-al-maram': { leather:'#793e55', dark:'#3a1c2b', foil:'#eaceaa', shelf:'#d5b9c3' },
  'tahawiyyah': { leather:'#3c4444', dark:'#1d2424', foil:'#ecd6a4', shelf:'#bfc7c4' },
  'alfiyyah-ibn-malik': { leather:'#254a58', dark:'#122c35', foil:'#e8ce8d', shelf:'#b0c7ca' },
};

export function BookEdition({book}: {book: MatnBook}) {
  const [back, setBack] = useState(false);
  const color = BINDINGS[book.id];
  const style = {'--binding':color.leather,'--binding-dark':color.dark,'--foil':color.foil,'--shelf-color':color.shelf} as CSSProperties;
  return (
    <div className="edition-scene" style={style}>
      <span className="edition-meta"><span>{book.mustawa===0?'Preparatory':'Level '+book.mustawa}</span><span>{book.discipline}</span></span>
      <button type="button" className={'edition-turn' + (back ? ' is-turned' : '')} aria-label={back ? 'Show front cover of ' + book.title : 'Show back cover of ' + book.title} aria-pressed={back} onClick={()=>setBack(v=>!v)}>
        <span className="edition-book">
          <span className={'edition-face edition-front motif-' + book.motif} aria-hidden={back}>
            <span className="binding-spine" />
            <span className="binding-frame"><i className="foil-corner top-left"/><i className="foil-corner top-right"/><i className="foil-corner bottom-left"/><i className="foil-corner bottom-right"/></span>
            <span className="edition-crest" aria-hidden="true"><span>ر</span></span>
            <span className="edition-title" lang="ar" dir="rtl">{book.arabicTitle}</span>
            <span className="edition-rule"><i/></span>
            <span className="edition-author" lang="ar" dir="rtl">{book.authorArabic}</span>
            <span className="edition-imprint" lang="ar" dir="rtl">رُسُوخ</span>
          </span>
          <span className="edition-face edition-back" aria-hidden={!back}>
            <span className="binding-spine" />
            <span className="binding-frame"/>
            <span className="edition-back-crest"><BookOpen size={19} strokeWidth={1.2}/></span>
            <span className="edition-back-title">{book.title}</span>
            <span className="edition-back-description">{book.description}</span>
            <span className="edition-rule"><i/></span>
            <span className="edition-back-author">{book.author}</span>
            <span className="edition-imprint" lang="ar" dir="rtl">رُسُوخ</span>
          </span>
        </span>
      </button>
      <button type="button" className="edition-flip" aria-label={back ? 'Return to front cover of ' + book.title : 'Turn to back cover of ' + book.title} onClick={()=>setBack(v=>!v)}><RotateCw size={14}/>{back?'Front cover':'Back cover'}</button>
    </div>
  );
}
