import { LazyMotion, MotionConfig } from 'motion/react';
import { BrowserRouter } from 'react-router';
import { Providers } from './providers';
import { BASENAME } from '../lib/basename';
import { AppRoutes } from './router';

// Motion features (~35 KB gzip) load after first paint; components use `m` from motion/react-m.
const loadMotionFeatures = () => import('./motion-features').then((mod) => mod.default);

export function App() {
  return (
    // reducedMotion="user": with prefers-reduced-motion, transforms and layout jumps instantly.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <BrowserRouter basename={BASENAME}>
          <Providers>
            <AppRoutes />
          </Providers>
        </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  );
}
