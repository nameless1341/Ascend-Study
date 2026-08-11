import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useTaskStore } from './stores/taskStore';
import { useApplyThemeClass } from './stores/themeStore';
import { AppBackground } from './components/AppBackground';
import { MainNavigation } from './navigation/MainNavigation';
import { Splash } from './features/splash/Splash';
import { Greeting } from './features/splash/Greeting';
import { Dashboard } from './features/dashboard/Dashboard';
import { Timetable } from './features/timetable/Timetable';
import { Ai } from './features/ai/Ai';
import { Learning } from './features/learning/Learning';
import { Tasks } from './features/tasks/Tasks';
import { Flashcards } from './features/flashcards/Flashcards';
import { Analytics } from './features/analytics/Analytics';
import { Settings } from './features/settings/Settings';

export function App() {
  useApplyThemeClass();
  const init = useTaskStore((s) => s.init);

  // Seed the IndexedDB before the main shell mounts.
  useEffect(() => {
    void init();
  }, [init]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/greeting" element={<Greeting />} />
        <Route
          path="/app"
          element={
            <AppBackground>
              {/* Greeting → app: 450ms fade (Flutter PageRouteBuilder). */}
              <div className="animate-route-fade-fast h-full">
                <MainNavigation />
              </div>
            </AppBackground>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="ai" element={<Ai />} />
          <Route path="learning" element={<Learning />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="flashcards" element={<Flashcards />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
