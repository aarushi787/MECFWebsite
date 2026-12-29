import './index.css';

import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import App from './App.tsx';
import { initScroll } from './engine/scroll';
import { normalizeLegacyUrl, resolvePath } from './router';
import { preloadPage } from './pages/lazyPages';

normalizeLegacyUrl();
initScroll();
// Render once the current page's code is here, so the first paint already has its content.
void preloadPage(resolvePath(window.location.pathname)?.page ?? 'home').then(() => {
  createRoot(document.getElementById('root')!).render(
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  );
});
