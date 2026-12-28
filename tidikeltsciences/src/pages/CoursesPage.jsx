import { useState } from 'react';
import { MainLayout } from '@/layouts/MainLayout';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SubjectCard } from '@/components/learning/SubjectCard';
import { getAllSubjects } from '@/services/contentService';

const FILTERS = [
  { id: 'ALL', label: 'All Modules' },
  { id: 'active', label: 'Active (v1)' },
  { id: 'coming_soon', label: 'Coming Soon' },
];

export function CoursesPage() {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const allSubjects = getAllSubjects();

  const filteredSubjects =
    statusFilter === 'ALL'
      ? allSubjects
      : allSubjects.filter((s) => s.status === statusFilter);

  return (
    <MainLayout>
      <SectionHeader
        eyebrow="Curriculum · USTHB Biology"
        title="Courses & Modules"
        description="Browse university biology subjects. Genetics is active in Version 1; additional L2 modules will follow in upcoming releases."
      />

      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter modules">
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

      {/* 2-Column Module Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredSubjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </div>
    </MainLayout>
  );
}
