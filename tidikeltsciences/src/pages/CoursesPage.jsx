import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { MainLayout } from '@/layouts/MainLayout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { SubjectCard } from '@/components/learning/SubjectCard';
import { getAllSubjects } from '@/services/contentService';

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
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const allSubjects = getAllSubjects();

  const normalizedQuery = normalizeText(searchQuery.trim());

  const filteredSubjects = allSubjects.filter((subject) => {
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
        eyebrow="Curriculum · USTHB Biology"
        title="Courses & Modules"
        description="Browse university biology subjects. Genetics is active in Version 1; additional L2 modules will follow in upcoming releases."
      />

      {/* Filter Pills & Search Toolbar */}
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
            placeholder="Search module (EN / FR)…"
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
          Showing {filteredSubjects.length} of {allSubjects.length} module
          {allSubjects.length === 1 ? '' : 's'}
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

      {/* Horizontal Editorial Catalog List */}
      {filteredSubjects.length > 0 ? (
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
