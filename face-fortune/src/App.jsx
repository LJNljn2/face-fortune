import { useState } from 'react';
import Landing from './pages/Landing';
import Capture from './pages/Capture';
import Analyzing from './pages/Analyzing';
import Result from './pages/Result';

const pages = {
  landing: Landing,
  capture: Capture,
  analyzing: Analyzing,
  result: Result,
};

export default function App() {
  const [page, setPage] = useState('landing');
  const [routeState, setRouteState] = useState({});

  const navigate = (target, state = {}) => {
    setRouteState(state);
    setPage(target);
  };

  const Page = pages[page] || Landing;
  return <Page onNavigate={navigate} {...routeState} />;
}
