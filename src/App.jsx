import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Landing from './pages/Landing';
import Capture from './pages/Capture';

const Analyzing = lazy(() => import('./pages/Analyzing'));
const Result = lazy(() => import('./pages/Result'));

const pages = {
  landing: Landing,
  capture: Capture,
  analyzing: Analyzing,
  result: Result,
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25, ease: 'easeIn' } },
};

export default function App() {
  const [page, setPage] = useState('landing');
  const [routeState, setRouteState] = useState({});

  const navigate = (target, state = {}) => {
    setRouteState(state);
    setPage(target);
  };

  const Page = pages[page] || Landing;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="min-h-screen"
      >
        <Suspense fallback={<div className="min-h-screen bg-gray-900" />}>
          <Page onNavigate={navigate} {...routeState} />
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
