import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LessonWorkspace } from '../components/lesson/LessonWorkspace';
import { CONTENT_CATALOG } from '../context/AppStateContext';

export const LessonPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = CONTENT_CATALOG.lessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="surface-panel" style={{ padding: '24px', maxWidth: '640px' }}>
        <span className="status-pill pending">Pending / Not Yet Authored</span>
        <h1 className="display-heading" style={{ fontSize: '18px', marginTop: '10px' }}>
          Lesson not available yet
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Chapters 1 and 2 (Electrostatics and Current Electricity) are complete. Chapters 3–5 remain honestly marked pending in the Academy syllabus manifest.
        </p>
        <Link to="/academy" className="btn btn-primary">
          <ArrowLeft size={14} />
          <span>Return to Academy</span>
        </Link>
      </div>
    );
  }

  return <LessonWorkspace lesson={lesson} />;
};
