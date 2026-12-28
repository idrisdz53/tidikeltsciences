import { subjects } from '@/data/subjects';
import { geneticsLessons } from '@/data/lessons/genetics';
import { tdTpResources } from '@/data/tdTpResources';

// Registry mapping subject slugs to their lesson lists.
// Adding Biophysics later is a 1-line addition here.
const lessonsBySubject = {
  genetics: geneticsLessons,
};

export function getAllSubjects() {
  return subjects;
}

export function getSubjectBySlug(subjectSlug) {
  return subjects.find((s) => s.slug === subjectSlug) || null;
}

export function getLessonsBySubject(subjectSlug) {
  const list = lessonsBySubject[subjectSlug] || [];
  return [...list].sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(subjectSlug, lessonSlug) {
  const list = getLessonsBySubject(subjectSlug);
  const index = list.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return null;

  return {
    lesson: list[index],
    prevLesson: index > 0 ? list[index - 1] : null,
    nextLesson: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function getTdTpResources({ type = 'ALL', subjectSlug = 'ALL' } = {}) {
  return tdTpResources.filter((item) => {
    const matchesType =
      type === 'ALL' ||
      (type === 'CORRECTION' ? item.hasCorrection : item.type === type);
    const matchesSubject =
      subjectSlug === 'ALL' || item.subjectSlug === subjectSlug;
    return matchesType && matchesSubject;
  });
}
