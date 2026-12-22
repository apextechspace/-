// Editorial summaries of historical sources; disputed data is labelled explicitly.
export interface ScholarBiography {
  fullName: string;
  born: string;
  birthplace: string;
  died: string;
  story: string;
  works: string[];
  sourceName: string;
  sourceUrl: string;
  source2?: string;
}
export const SCHOLAR_BIOGRAPHIES: Record<string, ScholarBiography> = {
  "al-ilbiri": {
    "fullName": "Abu Ishaq Ibrahim ibn Masud al-Tujibi al-Ilbiri",
    "born": "Second half of the fourth century AH (exact year uncertain)",
    "birthplace": "Vicinity of Granada, Al-Andalus",
    "died": "c. 460 AH / 1067 CE",
    "story": "An Andalusian jurist and poet associated with Elvira and Granada, al-Ilbiri studied with Ibn Abi Zamanin. He became known for poetry on asceticism and moral counsel. His celebrated Ta’iyyah addresses a student with advice on time, beneficial knowledge, humility and action. His exact birth year is uncertain, and different textual editions of the poem circulate.",
    "works": [
      "Ta’iyyat al-Ilbiri (Manzumat al-Ilbiri)",
      "Diwan Abi Ishaq al-Ilbiri (collected poetry)"
    ],
    "sourceName": "Arabic Encyclopedia · Abu Ishaq al-Ilbiri",
    "sourceUrl": "https://arab-ency.com.sy/details/159115",
    "source2": "https://sharh.qm.edu.sa/Courses/alilbiri/"
  },
  "al-jamzuri": {
    "fullName": "Sulayman ibn Husayn ibn Muhammad al-Jamzuri",
    "born": "Rabi al-Awwal, 1163–1169 AH (approximate range)",
    "birthplace": "Tanta, Egypt",
    "died": "Exact date uncertain",
    "story": "Al-Jamzuri was an Egyptian scholar of Quranic recitation and a Shafi’i jurist. His own account dates his birth to the 1160s AH. He studied with Nur al-Din Ali al-Mihi, to whom he credits the teaching behind his famous primer. He completed the 61-verse Tuhfat al-Atfal in 1198 AH and later wrote a commentary. His other works address Quranic readings. The precise year of his death is not securely documented.",
    "works": [
      "Tuhfat al-Atfal",
      "Fath al-Aqfal bi Sharh Tuhfat al-Atfal",
      "Kanz al-Ma’ani",
      "Al-Fath al-Rahmani"
    ],
    "sourceName": "University of the Holy Quran and Islamic Sciences · research biography (Arabic)",
    "sourceUrl": "https://quran-unv.edu.sd/public/includes/magazines/pdf/3_50_16.pdf#page=34",
    "source2": "https://www.alukah.net/culture/0/91308/"
  },
  "ibn-abd-al-wahhab": {
    "fullName": "Muhammad ibn Abd al-Wahhab ibn Sulayman al-Tamimi",
    "born": "1115 AH / c. 1703 CE",
    "birthplace": "Al-Uyaynah, Najd",
    "died": "1206 AH / 1792 CE",
    "story": "Born into a family of Hanbali jurists, he studied in Najd and travelled to the Hijaz, Basra and Al-Ahsa in pursuit of knowledge. His writings focused on tawhid and religious reform. He became a central figure in eighteenth-century Najd, where he formed an alliance with Muhammad ibn Saud. His short treatises are studied as introductions to creed.",
    "works": [
      "Kitab al-Tawhid",
      "Al-Usul al-Thalatha",
      "Al-Qawa’id al-Arba’",
      "Nawaqid al-Islam"
    ],
    "sourceName": "Journal of Islamic Studies, Oxford University Press",
    "sourceUrl": "https://academic.oup.com/jis/article/26/3/265/709610",
    "source2": "https://www.encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/abd-al-wahhab-muhammad-ibn-1703-1792"
  },
  "al-nawawi": {
    "fullName": "Muhyi al-Din Abu Zakariyya Yahya ibn Sharaf al-Nawawi",
    "born": "631 AH / 1233 CE",
    "birthplace": "Nawa, Syria",
    "died": "676 AH / 1277 CE",
    "story": "He moved to Damascus as a young student, devoted himself to intensive study and later taught at Dar al-Hadith al-Ashrafiyya. His work brought together hadith, Shafi’i jurisprudence and guidance on worship and character. Although he died in his forties, his writings became foundational study texts throughout the Muslim world.",
    "works": [
      "Al-Arba’un al-Nawawiyyah",
      "Riyad al-Salihin",
      "Al-Majmu’",
      "Sharh Sahih Muslim"
    ],
    "sourceName": "Cambridge University Press, Islamic Jurisprudence in the Classical Era",
    "sourceUrl": "https://www.cambridge.org/core/books/abs/islamic-jurisprudence-in-the-classical-era/nawawi-and-the-typologies-of-fiqh-writing/5B30B99DC779C889003429286067F492",
    "source2": "https://www.imamghazali.org/resources/imam-al-nawawi-biography"
  },
  "bakr-abu-zayd": {
    "fullName": "Bakr ibn Abdullah Abu Zayd",
    "born": "1365 AH / 1946 CE (IIFA)",
    "birthplace": "Al-Dawadmi, Saudi Arabia",
    "died": "1429 AH / 2008 CE",
    "story": "A Saudi jurist and scholar, he studied Sharia and continued his education at the Higher Institute of Judiciary. He served as a judge, lecturer at the Prophet’s Mosque and member of the Council of Senior Scholars. He was also the first president of the International Islamic Fiqh Academy council. His writing on the etiquette of learning addresses the character and discipline of the student.",
    "works": [
      "Hilyat Talib al-Ilm"
    ],
    "sourceName": "International Islamic Fiqh Academy",
    "sourceUrl": "https://iifa-aifi.org/en/48602.html"
  },
  "ibn-ajurrum": {
    "fullName": "Abu Abdullah Muhammad ibn Muhammad ibn Dawud al-Sanhaji (Ibn Ajurrum)",
    "born": "672 AH / 1273–1274 CE",
    "birthplace": "Fez, Morocco",
    "died": "723 AH / 1323 CE",
    "story": "A North African scholar of Arabic grammar and Quranic recitation, he studied in Fez and travelled east, including to Cairo and Makkah. He returned to Fez to teach. His concise grammatical introduction became an enduring starting point for students of Arabic, especially those learning the foundations of nahw.",
    "works": [
      "Al-Muqaddimah al-Ajurrumiyyah"
    ],
    "sourceName": "TDV Encyclopaedia of Islam",
    "sourceUrl": "https://islamansiklopedisi.org.tr/ibn-acurrum",
    "source2": "https://arab-ency.com.sy/details/1485"
  },
  "al-bayquni": {
    "fullName": "Umar (also reported as Taha) ibn Muhammad ibn Futuh al-Bayquni",
    "born": "Not reliably recorded",
    "birthplace": "Associated with Damascus",
    "died": "Exact date uncertain",
    "story": "Little is securely known about the life of the author of Al-Manzumah al-Bayquniyyah. Biographical references record differing names and place him in the eleventh century AH, alive before 1080 AH. His short didactic poem introduces the terminology of hadith sciences and has been widely studied with commentary. We avoid assigning a precise birth or death year where the record is unclear.",
    "works": [
      "Al-Manzumah al-Bayquniyyah"
    ],
    "sourceName": "Dar al-Hadith, citing al-Uthaymin’s commentary and biographical sources",
    "sourceUrl": "https://daralhadith.net/baquniyyah?section=biography"
  },
  "ibn-hisham": {
    "fullName": "Abu Muhammad Jamal al-Din Abdullah ibn Yusuf ibn Ahmad ibn Abdullah ibn Hisham al-Ansari",
    "born": "708 AH / 1309 CE",
    "birthplace": "Cairo, Egypt",
    "died": "761 AH / 1360 CE",
    "story": "Ibn Hisham received his education in Cairo, studying with leading teachers of Arabic and the religious sciences. He taught in Cairo and developed a reputation for precise grammatical analysis. His works move students from basic parsing toward the subtleties of Arabic syntax and meaning.",
    "works": [
      "Qatr al-Nada wa Ball al-Sada",
      "Mughni al-Labib",
      "Awdah al-Masalik"
    ],
    "sourceName": "TDV Encyclopaedia of Islam",
    "sourceUrl": "https://islamansiklopedisi.org.tr/ibn-hisam-en-nahvi"
  },
  "ibn-taymiyyah": {
    "fullName": "Taqi al-Din Ahmad ibn Abd al-Halim ibn Taymiyyah",
    "born": "661 AH / 1263 CE",
    "birthplace": "Harran",
    "died": "728 AH / 1328 CE",
    "story": "His family settled in Damascus when he was a child, fleeing the Mongol incursions. He became a Hanbali jurist, theologian and prolific author. His scholarship and reform arguments led to disputes with contemporaries and periods of imprisonment. He died in Damascus. His Al-Aqidah al-Wasitiyyah is a concise statement of creed.",
    "works": [
      "Al-Aqidah al-Wasitiyyah",
      "Dar’ Ta’arud al-Aql wa al-Naql",
      "Minhaj al-Sunnah"
    ],
    "sourceName": "Oxford Bibliographies in Islamic Studies",
    "sourceUrl": "https://academic.oup.com/reference/62361/reference-article-abstract/554574605",
    "source2": "https://plato.stanford.edu/entries/ibn-taymiyya/"
  },
  "ibn-hajar": {
    "fullName": "Abu al-Fadl Shihab al-Din Ahmad ibn Ali ibn Muhammad ibn Hajar al-Asqalani",
    "born": "773 AH / 1372 CE",
    "birthplace": "Old Cairo, Egypt",
    "died": "852 AH / 1449 CE",
    "story": "An influential scholar of hadith and Islamic history, Ibn Hajar learned and taught across the scholarly institutions of Cairo. He served repeatedly as chief Shafi’i judge. His commentary on Sahih al-Bukhari and his collection of evidence narrations remain important resources for advanced study of hadith and jurisprudence.",
    "works": [
      "Fath al-Bari",
      "Bulugh al-Maram",
      "Tahdhib al-Tahdhib"
    ],
    "sourceName": "TDV Encyclopaedia of Islam",
    "sourceUrl": "https://islamansiklopedisi.org.tr/ibn-hacer-el-askalani",
    "source2": "https://backoffice.biblio.ugent.be/download/8696948/8706648"
  },
  "al-tahawi": {
    "fullName": "Abu Ja’far Ahmad ibn Muhammad ibn Salamah al-Azdi al-Tahawi",
    "born": "239 AH / 853 CE (commonly reported)",
    "birthplace": "Taha, Egypt",
    "died": "321 AH / 933 CE",
    "story": "An early Egyptian Hanafi jurist and hadith scholar, Al-Tahawi lived during a formative period of Islamic scholarship. His writings addressed jurisprudence, narrations and the reconciliation of apparently conflicting reports. His brief creed became an influential text studied in subsequent centuries. Earlier sources differ on his birth year; 239 AH is the commonly reported date.",
    "works": [
      "Al-Aqidah al-Tahawiyyah",
      "Sharh Ma’ani al-Athar",
      "Sharh Mushkil al-Athar"
    ],
    "sourceName": "TDV Encyclopaedia of Islam",
    "sourceUrl": "https://islamansiklopedisi.org.tr/tahavi"
  },
  "ibn-malik": {
    "fullName": "Jamal al-Din Muhammad ibn Abdullah ibn Malik al-Ta’i al-Andalusi",
    "born": "c. 600 AH / 1203–1204 CE",
    "birthplace": "Jaén, Al-Andalus",
    "died": "672 AH / 1274 CE",
    "story": "Originally from Al-Andalus, Ibn Malik travelled east and eventually settled in Damascus. His scholarship shaped later approaches to Arabic syntax and morphology. The thousand-line Alfiyyah condensed a wide range of grammatical rules into memorable verse and inspired generations of commentaries.",
    "works": [
      "Alfiyyah Ibn Malik",
      "Tashil al-Fawa’id"
    ],
    "sourceName": "Arabic Encyclopedia",
    "sourceUrl": "https://arab-ency.com.sy/details/9058",
    "source2": "https://hurqalya.ucmerced.edu/node/552/"
  }
};
