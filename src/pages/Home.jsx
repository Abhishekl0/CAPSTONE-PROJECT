import { useStudyPlan } from '../context/StudyPlanContext.jsx';

function Home() {
  const { state } = useStudyPlan();
  const planCount = state.plans.length;
  const totalResources = state.plans.reduce((sum, plan) => sum + plan.resources.length, 0);
  const completed = state.plans.reduce((sum, plan) => sum + plan.resources.filter((item) => item.status === 'complete').length, 0);

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] bg-brand-600 p-10 text-white shadow-xl shadow-brand-500/20 sm:p-12">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-white/70">Education Project</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Learning Path Explorer</h1>
          <p className="mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
            Discover free learning resources, organize them into study plans, and track progress in a polished React app.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-white">Plans</h2>
          <p className="mt-3 text-4xl font-bold text-brand-300">{planCount}</p>
          <p className="mt-2 text-sm text-slate-400">Active study paths saved.</p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-white">Resources</h2>
          <p className="mt-3 text-4xl font-bold text-brand-300">{totalResources}</p>
          <p className="mt-2 text-sm text-slate-400">Items added to your plans.</p>
        </article>

        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-white">Completed</h2>
          <p className="mt-3 text-4xl font-bold text-brand-300">{completed}</p>
          <p className="mt-2 text-sm text-slate-400">Resources marked complete.</p>
        </article>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-white">How it works</h2>
          <ul className="mt-5 space-y-4 text-slate-400">
            <li>1. Search for books, courses, or topics with the Open Library API.</li>
            <li>2. Save resources into one or more study plans.</li>
            <li>3. Track progress and update status as you learn.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Project goals</h2>
          <p className="mt-4 text-slate-600">
            This project is built with React, React Router, Tailwind CSS, and the Fetch API. It demonstrates state management, CRUD operations, lazy loading, and persistence.
          </p>
        </div>
      </section>
    </section>
  );
}

export default Home;
