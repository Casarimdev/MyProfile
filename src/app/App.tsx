import { LazyMotion } from 'motion/react';
import { BrowserRouter } from 'react-router';
import { Providers } from './providers';
import { BASENAME } from '../lib/basename';
import { AppRoutes } from './router';

// Motion features (~35 KB gzip) load after first paint; components use `m` from motion/react-m.
const loadMotionFeatures = () => import('./motion-features').then((mod) => mod.default);

export function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <BrowserRouter basename={BASENAME}>
        <Providers>
          <AppRoutes />
        </Providers>
      </BrowserRouter>
    </LazyMotion>
  );
}
