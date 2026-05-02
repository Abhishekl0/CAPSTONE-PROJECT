import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Loading from './components/Loading.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Search = lazy(() => import('./pages/Search.jsx'));
const Plans = lazy(() => import('./pages/Plans.jsx'));
const ResourceDetail = lazy(() => import('./pages/ResourceDetail.jsx'));

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <Suspense fallback={<Loading />}> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/resources/:workKey" element={<ResourceDetail />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
