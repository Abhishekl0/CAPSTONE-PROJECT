import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ResourceCard from '../components/ResourceCard.jsx';
import { useStudyPlan } from '../context/StudyPlanContext.jsx';

function adaptResult(doc) {
  return {
    id: doc.key,
    workKey: doc.key.replace('/works/', ''),
    title: doc.title,
    authors: doc.author_name,
    coverId: doc.cover_i,
    firstPublishYear: doc.first_publish_year,
    subjects: doc.subject?.slice(0, 4)
  };
}

function Search() {
  const { state, dispatch } = useStudyPlan();
  const [query, setQuery] = useState(state.recentSearch || 'javascript');
  const [page, setPage] = useState(1);
  const [results, setResults] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    setError('');
    fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&page=${page}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Search failed');
        }
        return response.json();
      })
      .then((data) => {
        setResults((prev) => (page === 1 ? data.docs.map(adaptResult) : [...prev, ...data.docs.map(adaptResult)]));
        setTotalPages(Math.min(20, Math.ceil(data.numFound / 100)));
      })
      .catch((e) => setError(e.message || 'Network error, please try again.'))
      .finally(() => setLoading(false));
  }, [page, query]);

  useEffect(() => {
    dispatch({ type: 'set_search', payload: query });
  }, [dispatch, query]);

  const hasMore = page < totalPages;

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(1);
  };

  const handleAddResource = (resource) => {
    if (state.plans.length === 0) {
      if (!window.confirm('No plans exist yet. Create one on the Plans page?')) return;
      navigate('/plans');
      return;
    }
    const planId = state.plans[0].id;
    dispatch({ type: 'add_resource', payload: { planId, resource } });
  };

  const visibleResults = useMemo(() => results.slice(0, results.length), [results]);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-white">Search learning resources</h2>
        <p className="mt-2 text-slate-400">Search books and educational material from Open Library by topic, author, or keyword.</p>

        <form onSubmit={handleSearch} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="search"
            placeholder="Search topics, skills, or book titles"
            className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 shadow-sm"
          />
          <button className="rounded-2xl bg-brand-600 px-5 py-3 text-white transition hover:bg-brand-700" type="submit">
            Search
          </button>
        </form>
      </section>

      {error ? (
        <div className="rounded-3xl border border-red-600 bg-red-950/80 p-6 text-red-300 shadow-sm">{error}</div>
      ) : null}

      <section className="grid gap-6 lg:grid-cols-3">
        {visibleResults.length === 0 && !loading ? (
          <div className="col-span-full rounded-3xl border border-dashed border-slate-700 bg-slate-950 p-10 text-slate-400 shadow-sm">
            Start with a search term and explore resources.
          </div>
        ) : (
          visibleResults.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} onAdd={handleAddResource} />
          ))
        )}
      </section>

      <div className="flex items-center justify-between">
        {loading ? (
          <div className="text-slate-600">Loading results…</div>
        ) : hasMore ? (
          <button
            onClick={() => setPage((page) => page + 1)}
            className="rounded-full bg-brand-500 px-5 py-3 text-white transition hover:bg-brand-400"
          >
            Load more
          </button>
        ) : (
          results.length > 0 && <span className="text-slate-500">No more results.</span>
        )}
      </div>
    </div>
  );
}

export default Search;
