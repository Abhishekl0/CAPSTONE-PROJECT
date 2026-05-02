import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStudyPlan } from '../context/StudyPlanContext.jsx';

function getCoverUrl(coverId) {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : 'https://via.placeholder.com/400x600?text=No+Cover';
}

function ResourceDetail() {
  const { workKey } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useStudyPlan();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    fetch(`https://openlibrary.org/works/${workKey}.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load resource detail');
        }
        return response.json();
      })
      .then((data) => {
        const resourceItem = {
          id: data.key,
          workKey,
          title: data.title,
          authors: data.authors?.map((author) => author.name).filter(Boolean) ?? [],
          coverId: data.covers?.[0],
          description: typeof data.description === 'string' ? data.description : data.description?.value,
          subjects: data.subjects?.slice(0, 8) ?? []
        };
        setResource(resourceItem);
      })
      .catch((error) => setError(error.message || 'Unable to fetch details'))
      .finally(() => setLoading(false));
  }, [workKey]);

  const handleAddResource = () => {
    if (!resource) return;
    if (state.plans.length === 0) {
      navigate('/plans');
      return;
    }
    dispatch({ type: 'add_resource', payload: { planId: state.plans[0].id, resource } });
  };

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-slate-600">Loading resource details…</div>
    );
  }

  if (error) {
    return <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-red-700">{error}</div>;
  }

  return (
    <section className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-sm">
        <img src={getCoverUrl(resource.coverId)} alt={resource.title} className="w-full rounded-3xl object-cover" />
        <button
          onClick={handleAddResource}
          className="mt-6 w-full rounded-3xl bg-brand-500 px-5 py-3 text-white transition hover:bg-brand-400"
        >
          Add to plan
        </button>
      </div>
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-sm">
          <h1 className="text-3xl font-semibold text-white">{resource.title}</h1>
          <p className="mt-3 text-slate-400">{resource.authors?.join(', ') || 'Unknown author'}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {resource.subjects.map((subject) => (
              <span key={subject} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                {subject}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-white">Description</h2>
          <p className="mt-4 max-w-3xl text-slate-400">{resource.description || 'No description available.'}</p>
        </div>
      </div>
    </section>
  );
}

export default ResourceDetail;
