import { useState } from 'react';
import { MainLayout } from '@/layouts/MainLayout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResourceRow } from '@/components/learning/ResourceRow';
import { getTdTpResources } from '@/services/contentService';

const TYPE_FILTERS = [
  { id: 'ALL', label: 'All Resources' },
  { id: 'TD', label: 'TD (Tutorials)' },
  { id: 'TP', label: 'TP (Lab Protocols)' },
  { id: 'CORRECTION', label: 'With Corrections' },
];

export function TdTpPage() {
  const [typeFilter, setTypeFilter] = useState('ALL');
  const resources = getTdTpResources({ type: typeFilter, subjectSlug: 'genetics' });

  return (
    <MainLayout>
      <SectionHeader
        eyebrow="Exam & Lab Preparation"
        title="TD & TP Resources"
        description="Downloadable exercise sheets (Travaux Dirigés), laboratory protocols (Travaux Pratiques), and worked corrections."
      />

      {/* Filter Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {TYPE_FILTERS.map((filter) => {
            const isSelected = typeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setTypeFilter(filter.id)}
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

        <span className="font-mono text-xs text-ink-muted">
          Module: Genetics (v1) · {resources.length} item{resources.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Editorial Resource List */}
      <div className="rounded-[8px] border border-hairline bg-surface px-5 sm:px-6">
        {resources.length > 0 ? (
          resources.map((resource) => (
            <ResourceRow key={resource.id} resource={resource} />
          ))
        ) : (
          <p className="py-10 text-center text-sm text-ink-muted">
            No resources match this filter yet.
          </p>
        )}
      </div>
    </MainLayout>
  );
}
