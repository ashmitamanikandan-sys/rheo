import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { AppStateProvider } from './context/AppStateContext';
import { AcademyPage } from './pages/AcademyPage';
import { DerivationsPage } from './pages/DerivationsPage';
import { ExaminationPage } from './pages/ExaminationPage';
import { FormulaAtlasPage } from './pages/FormulaAtlasPage';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { NotebookPage } from './pages/NotebookPage';
import { ProblemLabPage } from './pages/ProblemLabPage';
import { RevisionPage } from './pages/RevisionPage';
import { SettingsPage } from './pages/SettingsPage';
import { StudyOverviewPage } from './pages/StudyOverviewPage';
import { UnitAtlasPage } from './pages/UnitAtlasPage';

export const App: React.FC = () => {
  return (
    <AppStateProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/derivations" element={<DerivationsPage />} />
            <Route path="/problems" element={<ProblemLabPage />} />
            <Route path="/formulas" element={<FormulaAtlasPage />} />
            <Route path="/units" element={<UnitAtlasPage />} />
            <Route path="/examination" element={<ExaminationPage />} />
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="/notebook" element={<NotebookPage />} />
            <Route path="/overview" element={<StudyOverviewPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppStateProvider>
  );
};

export default App;
