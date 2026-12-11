import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initScroll } from './engine/scroll';

initScroll();
createRoot(document.getElementById('root')!).render(<App />);
