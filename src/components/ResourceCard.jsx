import { Link } from 'react-router-dom';

function getCoverUrl(coverId) {
  return coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : 'https://via.placeholder.com/220x300?text=No+Cover';
}

function ResourceCard({ resource, onAdd, addLabel = 'Add to plan' }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 text-slate-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/resources/${encodeURIComponent(resource.workKey)}`} className="block">
        <img
          src={getCoverUrl(resource.coverId)}
          alt={resource.title}
          className="h-72 w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="space-y-3 p-4">
        <div>
          <Link to={`/resources/${encodeURIComponent(resource.workKey)}`} className="text-lg font-semibold text-white hover:text-brand-300">
            {resource.title}
          </Link>
          <p className="text-sm text-slate-400">{resource.authors?.join(', ') || 'Unknown author'}</p>
        </div>
        <p className="text-sm text-slate-400">{resource.firstPublishYear || 'Year unknown'}</p>
        <button
          onClick={() => onAdd?.(resource)}
          className="inline-flex items-center justify-center rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          {addLabel}
        </button>
      </div>
    </article>
  );
}

export default ResourceCard;
