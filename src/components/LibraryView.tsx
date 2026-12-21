import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Search, Star, X } from 'lucide-react';
import { HERO_COURTYARD_IMAGE } from '../data/mutun';
import { findScholarById, MUSTAWA_LABELS, SCHOLARS } from '../data/scholars';
import { Discipline, MatnBook, MustawaLevel, PracticeMode, StudentProgress } from '../types';
import { getOrCreateStageProgress, getRankInfo, getTodayKey } from '../utils/progress';
import { GeometricCover } from './GeometricCover';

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

  const [browseMode, setBrowseMode] = useState<'curriculum' | 'scholars'>('curriculum');
  const [selectedLevel, setSelectedLevel] = useState<'All' | MustawaLevel>('All');
  const [selectedDiscipline, setSelectedDiscipline] = useState<'All' | Discipline>('All');
  const [selectedScholarId, setSelectedScholarId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const disciplines: ('All' | Discipline)[] = ['All', 'Aqidah', 'Hadith', 'Grammar', 'Adab'];
  const levels: ('All' | MustawaLevel)[] = ['All', 1, 2, 3, 4, 5];

  const activeScholar = selectedScholarId ? findScholarById(selectedScholarId) : null;

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books
      .filter((b) => selectedLevel === 'All' || b.mustawa === selectedLevel)
      .filter((b) => selectedDiscipline === 'All' || b.discipline === selectedDiscipline)
      .filter((b) => !selectedScholarId || b.scholarId === selectedScholarId)
      .map((book) => {
        if (!q) return book;
        const bookMatches =
          book.title.toLowerCase().includes(q) ||
          book.arabicTitle.includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.authorArabic.includes(q) ||
          book.discipline.toLowerCase().includes(q);
        if (bookMatches) return book;
        const matchingStages = book.stages.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.arabicTitle.includes(q) ||
            s.summary.toLowerCase().includes(q)
        );
        return matchingStages.length > 0 ? { ...book, stages: matchingStages } : null;
      })
      .filter((b): b is MatnBook => b !== null);
  }, [books, selectedLevel, selectedDiscipline, selectedScholarId, searchQuery]);

  const filteredScholars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCHOLARS.filter((s) => {
      if (selectedDiscipline !== 'All' && !s.disciplines.includes(selectedDiscipline)) {
        return false;
      }
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.arabicName.includes(q) ||
        s.origin.toLowerCase().includes(q) ||
        s.bio.toLowerCase().includes(q)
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
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      {/* Editorial Split Hero */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#526058] dark:text-[#98A8A0]">
              Levels 1–5 <span aria-hidden="true">·</span> {SCHOLARS.length} Sunni Scholars{' '}
              <span aria-hidden="true">·</span> Spaced Review
            </p>
            <h1 className="font-display text-4xl leading-[1.12] font-semibold tracking-tight text-[#18221D] sm:text-5xl dark:text-[#EDF2EE]">
              Preserve the classical mutun, one level at a time.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#526058] dark:text-[#A4B3AC]">
              A calm memorization studio structured from Al-Mustawa al-Awwal through
              Al-Mustawa al-Khamis. Browse texts by scholar, discipline, or level across
              Aqidah, Hadith, Arabic grammar, and student etiquette.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onStartStage(nextStage.id, 'study')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#14533C] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
            >
              <span>Begin {nextStage.title}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenReview}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-md border border-[#CBD3CA] bg-transparent px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#18221D] transition-colors duration-150 hover:bg-[#EFF2EC] dark:border-[#2C3C35] dark:text-[#EDF2EE] dark:hover:bg-[#192420]"
            >
              {dueCount > 0 ? `Review queue (${dueCount})` : 'Open review queue'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-72 overflow-hidden rounded-lg border border-[#E0E5DD] sm:h-80 lg:h-full lg:min-h-[340px] dark:border-[#23302B]">
            <GeometricCover
              variant="star"
              arabicTitle="طَلَبُ العِلْمِ"
              imageSrc={HERO_COURTYARD_IMAGE}
              imageAlt="Quiet limestone courtyard arches illuminated with an eight-point geometric star shadow"
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Full-width 4-column Progress Summary Strip */}
      <section
        aria-label="Study summary"
        className="mt-10 grid grid-cols-2 gap-6 border-y border-[#E0E5DD] py-6 md:grid-cols-4 dark:border-[#23302B]"
      >
        <div>
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">Rank</p>
          <p className="font-display mt-1 text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
            {rank.title}
          </p>
          <p className="mt-0.5 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
            {progress.totalXp} XP total
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">Today</p>
          <p className="font-display mt-1 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
            {todayXp} / {progress.dailyGoalXp} XP
          </p>
          <div className="mt-2 h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-[#E4E9E2] dark:bg-[#24322C]">
            <div
              className="h-full rounded-full bg-[#14533C] transition-all duration-300 dark:bg-[#4EA882]"
              style={{
                width: `${Math.min(100, Math.round((todayXp / progress.dailyGoalXp) * 100))}%`,
              }}
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Daily streak
          </p>
          <p className="font-display mt-1 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
            {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-0.5 text-xs text-[#526058] dark:text-[#98A8A0]">
            {progress.streakDays > 0 ? 'Consistency recorded' : 'Start today'}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-[#526058] dark:text-[#98A8A0]">
            Passages mastered
          </p>
          <p className="font-display mt-1 text-xl font-semibold text-[#18221D] tabular-nums dark:text-[#EDF2EE]">
            {masteredStages} / {totalStages}
          </p>
          <p className="mt-0.5 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
            {dueCount} due for review
          </p>
        </div>
      </section>

      {/* Curated Mutun Library / Scholars Directory */}
      <section className="mt-14 space-y-6" aria-labelledby="library-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="library-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#18221D] sm:text-3xl dark:text-[#EDF2EE]"
            >
              {browseMode === 'curriculum' ? 'Core Curriculum' : 'Sunni Scholars'}
            </h2>
            <p className="mt-1 text-sm text-[#526058] dark:text-[#98A8A0]">
              {browseMode === 'curriculum'
                ? 'Browse classical texts by Mustawa level (1–5), discipline, or author.'
                : 'Select any scholar below to view and study their preserved works.'}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 self-start rounded-lg bg-[#ECEFE9] p-1 sm:self-auto dark:bg-[#18231E]"
            role="tablist"
            aria-label="Browse mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={browseMode === 'curriculum'}
              onClick={() => setBrowseMode('curriculum')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                browseMode === 'curriculum'
                  ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#25362F] dark:text-[#EDF2EE]'
                  : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
              }`}
            >
              Books ({books.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={browseMode === 'scholars'}
              onClick={() => setBrowseMode('scholars')}
              className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                browseMode === 'scholars'
                  ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#25362F] dark:text-[#EDF2EE]'
                  : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0]'
              }`}
            >
              Scholars ({SCHOLARS.length})
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="space-y-3 border-b border-[#E0E5DD] pb-5 dark:border-[#23302B]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg bg-[#ECEFE9] p-1 dark:bg-[#18231E]"
              role="tablist"
              aria-label="Filter by discipline"
            >
              {disciplines.map((d) => {
                const active = selectedDiscipline === d;
                return (
                  <button
                    key={d}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDiscipline(d)}
                    className={`min-h-[34px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#18221D] shadow-xs dark:bg-[#25362F] dark:text-[#EDF2EE]'
                        : 'text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]'
                    }`}
                  >
                    {d}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#7B8A82]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  browseMode === 'curriculum'
                    ? 'Search books, authors, passages…'
                    : 'Search scholars or origins…'
                }
                aria-label="Search library"
                className="min-h-[40px] w-full rounded-md border border-[#D4DCD2] bg-white pr-3 pl-9 text-sm text-[#18221D] placeholder:text-[#7D8C84] dark:border-[#283831] dark:bg-[#141E1A] dark:text-[#EDF2EE] dark:placeholder:text-[#6D7D75]"
              />
            </div>
          </div>

          {/* Mustawa Levels 1–5 selector (when browsing books) */}
          {browseMode === 'curriculum' && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter by Mustawa level"
              >
                {levels.map((lvl) => {
                  const active = selectedLevel === lvl;
                  return (
                    <button
                      key={String(lvl)}
                      type="button"
                      onClick={() => setSelectedLevel(lvl)}
                      className={`min-h-[34px] cursor-pointer rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#14533C] bg-[#14533C] text-white dark:border-[#4EA882] dark:bg-[#2B7A5B]'
                          : 'border-[#DCE3DA] bg-white text-[#526058] hover:border-[#14533C] hover:text-[#18221D] dark:border-[#283831] dark:bg-[#141E1A] dark:text-[#A4B3AC]'
                      }`}
                    >
                      {lvl === 'All' ? 'All Levels' : `${MUSTAWA_LABELS[lvl].en}`}
                    </button>
                  );
                })}
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear filters</span>
                </button>
              )}
            </div>
          )}

          {/* Active Scholar Banner when filtering by author */}
          {browseMode === 'curriculum' && activeScholar && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-[#F2F5F0] px-4 py-3 dark:bg-[#141E1A]">
              <div>
                <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                  Showing works by <span aria-hidden="true">·</span> {activeScholar.era}
                </p>
                <p className="text-sm font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                  {activeScholar.name}{' '}
                  <span
                    className="font-arabic ml-2 text-base font-normal text-[#14533C] dark:text-[#66BA95]"
                    dir="rtl"
                  >
                    {activeScholar.arabicName}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedScholarId(null)}
                className="cursor-pointer text-xs font-medium text-[#14533C] underline-offset-4 hover:underline dark:text-[#66BA95]"
              >
                Show all scholars
              </button>
            </div>
          )}
        </div>

        {/* Scholars Directory View */}
        {browseMode === 'scholars' ? (
          filteredScholars.length === 0 ? (
            <div className="rounded-lg border border-[#E0E5DD] bg-white p-10 text-center dark:border-[#23302B] dark:bg-[#141E1A]">
              <p className="text-sm font-medium text-[#18221D] dark:text-[#EDF2EE]">
                No scholars match the current filter.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-3 cursor-pointer text-xs font-medium text-[#14533C] underline-offset-4 hover:underline dark:text-[#66BA95]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 pt-2 md:grid-cols-2">
              {filteredScholars.map((scholar) => {
                const scholarBooks = books.filter((b) => b.scholarId === scholar.id);
                return (
                  <article
                    key={scholar.id}
                    className="flex flex-col justify-between gap-5 rounded-lg border border-[#E0E5DD] bg-white p-6 dark:border-[#23302B] dark:bg-[#141E1A]"
                  >
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                        {scholar.era} <span aria-hidden="true">·</span> {scholar.origin}{' '}
                        <span aria-hidden="true">·</span>{' '}
                        {scholar.disciplines.join(', ')}
                      </p>
                      <div className="space-y-0.5">
                        <h3 className="font-display text-xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                          {scholar.name}
                        </h3>
                        <p
                          className="font-arabic text-lg text-[#14533C] dark:text-[#66BA95]"
                          dir="rtl"
                        >
                          {scholar.arabicName}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[#42514A] dark:text-[#B4C2BA]">
                        {scholar.bio}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EBEEE9] pt-4 dark:border-[#23302B]">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {scholarBooks.length}{' '}
                        {scholarBooks.length === 1 ? 'book' : 'books'} in library
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBrowseScholar(scholar.id)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md bg-[#14533C] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
                      >
                        <span>View texts</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : (
          /* Curriculum Books View */
          <div className="space-y-10 pt-2">
            {filteredBooks.length === 0 ? (
              <div className="rounded-lg border border-[#E0E5DD] bg-white p-10 text-center dark:border-[#23302B] dark:bg-[#141E1A]">
                <p className="text-sm font-medium text-[#18221D] dark:text-[#EDF2EE]">
                  No books or passages match your filters.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-3 cursor-pointer text-xs font-medium text-[#14533C] underline-offset-4 hover:underline dark:text-[#66BA95]"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              filteredBooks.map((book) => {
                const completedCount = book.stages.filter(
                  (s) => (progress.stageProgress[s.id]?.masteryLevel ?? 0) >= 3
                ).length;
                const totalStarsEarned = book.stages.reduce(
                  (acc, s) => acc + (progress.stageProgress[s.id]?.masteryLevel ?? 0),
                  0
                );
                const maxStars = book.stages.length * 3;
                const pct = Math.round((totalStarsEarned / maxStars) * 100);
                const levelMeta = MUSTAWA_LABELS[book.mustawa];

                return (
                  <article
                    key={book.id}
                    className="overflow-hidden rounded-lg border border-[#E0E5DD] bg-white dark:border-[#23302B] dark:bg-[#141E1A]"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Cover */}
                      <div className="group lg:col-span-4">
                        <GeometricCover
                          variant={book.motif}
                          arabicTitle={book.arabicTitle}
                          imageSrc={book.coverImage}
                          imageAlt={book.title}
                          className="h-52 w-full lg:h-full lg:min-h-[260px]"
                        />
                      </div>

                      {/* Content & Stages */}
                      <div className="flex flex-col justify-between gap-6 p-6 lg:col-span-8 lg:p-8">
                        <div className="space-y-3">
                          <p className="text-xs text-[#526058] dark:text-[#98A8A0]">
                            {levelMeta.en} ({levelMeta.ar}) <span aria-hidden="true">·</span>{' '}
                            {book.discipline} <span aria-hidden="true">·</span>{' '}
                            {book.stages.length}{' '}
                            {book.stages.length === 1 ? 'stage' : 'stages'}
                          </p>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-2xl font-semibold text-[#18221D] dark:text-[#EDF2EE]">
                              {book.title}
                            </h3>
                            <span
                              className="font-arabic text-xl text-[#14533C] dark:text-[#66BA95]"
                              dir="rtl"
                            >
                              {book.arabicTitle}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleBrowseScholar(book.scholarId)}
                            className="cursor-pointer text-left text-sm text-[#526058] underline-offset-4 hover:text-[#14533C] hover:underline dark:text-[#98A8A0] dark:hover:text-[#66BA95]"
                          >
                            {book.author}
                          </button>
                          <p className="max-w-2xl text-sm leading-relaxed text-[#38463F] dark:text-[#C5D1CA]">
                            {book.description}
                          </p>

                          {/* Progress Bar */}
                          <div className="flex items-center gap-3 pt-1">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E8ECE6] dark:bg-[#23302B]">
                              <div
                                className="h-full rounded-full bg-[#14533C] transition-all duration-300 dark:bg-[#4EA882]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-xs font-medium text-[#526058] tabular-nums dark:text-[#98A8A0]">
                              {completedCount}/{book.stages.length} mastered
                            </span>
                          </div>
                        </div>

                        {/* Stages list using clean hairline dividers */}
                        <div className="divide-y divide-[#EBEEE9] border-t border-[#EBEEE9] dark:divide-[#23302B] dark:border-[#23302B]">
                          {book.stages.map((stage) => {
                            const sp = getOrCreateStageProgress(progress, stage.id, book.id);
                            return (
                              <button
                                key={stage.id}
                                type="button"
                                onClick={() => onStartStage(stage.id, 'study')}
                                className="group flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors hover:text-[#14533C] dark:hover:text-[#7CD0AB]"
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-baseline gap-2.5">
                                    <span className="text-xs font-medium text-[#526058] tabular-nums dark:text-[#98A8A0]">
                                      {String(stage.number).padStart(2, '0')}
                                    </span>
                                    <span className="truncate text-sm font-medium text-[#18221D] group-hover:text-[#14533C] dark:text-[#EDF2EE] dark:group-hover:text-[#7CD0AB]">
                                      {stage.title}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-4">
                                  <span
                                    className="hidden items-center gap-0.5 sm:flex"
                                    aria-label={`${sp.masteryLevel} of 3 stars`}
                                  >
                                    {[1, 2, 3].map((starIdx) => (
                                      <Star
                                        key={starIdx}
                                        className={`h-3.5 w-3.5 ${
                                          starIdx <= sp.masteryLevel
                                            ? 'fill-[#8F6520] text-[#8F6520] dark:fill-[#D4A857] dark:text-[#D4A857]'
                                            : 'text-[#CFD7CE] dark:text-[#2D3C35]'
                                        }`}
                                        aria-hidden="true"
                                      />
                                    ))}
                                  </span>
                                  <span className="text-xs text-[#526058] tabular-nums dark:text-[#98A8A0]">
                                    {stage.estimatedMinutes} min
                                  </span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 text-[#7B8A82] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#14533C] dark:group-hover:text-[#7CD0AB]"
                                    aria-hidden="true"
                                  />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </section>
    </div>
  );
}
