import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { Layout } from './layout/Layout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Case pages (and their demos) are separate chunks: the home page never downloads them.
const CaseStudyPage = lazy(() => import('../features/work/CaseStudyPage'));

/** Routes: / (home), /work/:slug (lazy case study) and a catch-all 404. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route
          path="work/:slug"
          element={
            <Suspense fallback={<div className="min-h-svh" aria-busy="true" />}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
