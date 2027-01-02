import { useState } from 'react';
import { ArrowRight, GraduationCap, Search, X } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SubjectCard } from '@/components/learning/SubjectCard';
import { getAllLevels, getAllSubjects } from '@/services/contentService';

const FILTERS = [
  { id: 'ALL', label: 'All Modules' },
  { id: 'active', label: 'Active (v1)' },
  { id: 'coming_soon', label: 'Coming Soon' },
];

function normalizeText(value = '') {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState('L2');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const allLevels = getAllLevels();
  const levelSubjects = getAllSubjects({ levelCode: selectedLevel });
  const activeLevelMeta = allLevels.find((lvl) => lvl.code === selectedLevel) || null;

  const normalizedQuery = normalizeText(searchQuery.trim());

  const filteredSubjects = levelSubjects.filter((subject) => {
    const matchesStatus =
      statusFilter === 'ALL' || subject.status === statusFilter;

    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeText(
      `${subject.title} ${subject.frenchTitle || ''} ${subject.description || ''}`
    );
    return haystack.includes(normalizedQuery);
  });

  const hasActiveFilters = statusFilter !== 'ALL' || normalizedQuery.length > 0;

  const handleReset = () => {
    setStatusFilter('ALL');
    setSearchQuery('');
  };

  return (
    <MainLayout>
      <SectionHeader
        eyebrow="Curriculum · LMD Biology (L1 → M2)"
        title="Courses & Modules"
        description="Structured across all five university levels (L1, L2, L3, Master 1, Master 2). We are currently focused on building out L2 Licence."
      />

      {/* 5-Level LMD Study Selector */}
      <nav aria-label="Study levels" className="mb-8">
        <p className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-sage">
          <GraduationCap size={14} strokeWidth={1.75} aria-hidden="true" />
          Select Academic Level
        </p>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {allLevels.map((level) => {
            const isSelected = selectedLevel === level.code;
            const isLevelActive = level.status === 'active';

            return (
              <button
                key={level.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedLevel(level.code);
                  setStatusFilter('ALL');
                  setSearchQuery('');
                }}
                className={`flex flex-col items-start rounded-[8px] border px-4 py-3 text-start transition-colors duration-150 ${
                  isSelected
                    ? 'border-forest bg-sage-tint text-ink'
                    : 'border-hairline bg-surface text-ink-muted hover:border-sage hover:text-ink'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-sm font-semibold ${
                      isSelected ? 'text-forest' : 'text-ink'
                    }`}
                  >
                    {level.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isLevelActive ? 'text-forest' : 'text-ink-muted'
                    }`}
                  >
                    {isLevelActive ? 'Active' : 'Soon'}
                  </span>
                </div>
                <span className="mt-1 text-xs text-ink-muted">
                  {level.label}
                </span>
              </button>
            );
          })}
        </div>

        {activeLevelMeta && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-hairline bg-surface px-4 py-2.5 text-xs text-ink-muted">
            <span>{activeLevelMeta.description}</span>
            <Badge variant={activeLevelMeta.status === 'active' ? 'active' : 'soon'}>
              {activeLevelMeta.label}
            </Badge>
          </div>
        )}
      </nav>

      {/* Filter Pills & Search Toolbar (shown when the level has subjects) */}
      {levelSubjects.length > 0 && (
        <>
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter modules">
              {FILTERS.map((filter) => {
                const isSelected = statusFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setStatusFilter(filter.id)}
                    className={`rounded-[6px] border px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isSelected
                        ? 'border-forest bg-forest text-canvas'
                        : 'border-hairline bg-surface text-ink-muted hover:border-sage hover:text-ink'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input (EN / FR accent-insensitive) */}
            <div className="relative w-full lg:w-[290px]">
              <Search
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={`Search ${selectedLevel} (EN / FR)…`}
                aria-label="Search modules by English or French name"
                className="w-full rounded-[6px] border border-hairline bg-surface py-2 ps-10 pe-9 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-[4px] p-1 text-ink-muted hover:bg-subtle hover:text-ink"
                >
                  <X size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-4 flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <span>
              {selectedLevel}: showing {filteredSubjects.length} of{' '}
              {levelSubjects.length} module{levelSubjects.length === 1 ? '' : 's'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="text-forest underline underline-offset-4 hover:text-forest-hover"
              >
                Reset filters
              </button>
            )}
          </div>
        </>
      )}

      {/* Horizontal Editorial Catalog List or Empty / Coming-Soon Level State */}
      {levelSubjects.length === 0 ? (
        <div className="rounded-[8px] border border-hairline bg-surface px-6 py-14 text-center">
          <Badge variant="soon" className="mb-3">
            {activeLevelMeta?.label || selectedLevel} · Coming Soon
          </Badge>
          <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
            No modules published for {activeLevelMeta?.label || selectedLevel} yet
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
            We are focusing on <strong className="font-semibold text-ink">L2 Licence</strong>{' '}
            first before expanding into the remaining LMD years.
          </p>
          <div className="mt-6">
            <Button variant="primary" onClick={() => setSelectedLevel('L2')}>
              Explore L2 Licence
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : filteredSubjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      ) : (
        <div className="rounded-[8px] border border-hairline bg-surface px-6 py-12 text-center">
          <p className="font-serif text-lg font-semibold text-ink">
            No matching modules found
          </p>
          <p className="mt-1.5 text-sm text-ink-muted">
            Try searching in English or French (for example, &ldquo;Genetics&rdquo;
            or &ldquo;Biophysique&rdquo;).
          </p>
          <div className="mt-5">
            <Button variant="secondary" onClick={handleReset}>
              Clear filters
            </Button>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
