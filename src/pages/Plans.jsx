import { useMemo, useState } from 'react';
import { useStudyPlan } from '../context/StudyPlanContext.jsx';

function buildProgress(plan) {
  if (plan.resources.length === 0) return 0;
  const completed = plan.resources.filter((item) => item.status === 'complete').length;
  return Math.round((completed / plan.resources.length) * 100);
}

function Plans() {
  const { state, dispatch } = useStudyPlan();
  const [planName, setPlanName] = useState('');

  const sortedPlans = useMemo(
    () => [...state.plans].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [state.plans]
  );

  const handleCreate = (event) => {
    event.preventDefault();
    const name = planName.trim();
    if (!name) return;
    dispatch({
      type: 'create_plan',
      payload: {
        id: crypto.randomUUID(),
        name,
        createdAt: new Date().toISOString(),
        resources: []
      }
    });
    setPlanName('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this plan?')) {
      dispatch({ type: 'delete_plan', payload: id });
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-white">Study Plans</h2>
        <p className="mt-2 text-slate-400">Create and manage your study paths for learning projects and topics.</p>

        <form onSubmit={handleCreate} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={planName}
            onChange={(event) => setPlanName(event.target.value)}
            type="text"
            placeholder="New plan name"
            className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 shadow-sm"
          />
          <button className="rounded-2xl bg-brand-600 px-5 py-3 text-white transition hover:bg-brand-700" type="submit">
            Add Plan
          </button>
        </form>
      </div>

      {sortedPlans.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950 p-10 text-slate-400 text-center shadow-sm">
          No plans yet. Start by creating one and then visit the search page to add resources.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {sortedPlans.map((plan) => (
            <section key={plan.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">Created on {new Date(plan.createdAt).toLocaleDateString()}</p>
                </div>
                <button
                  onClick={() => handleDelete(plan.id)}
                  className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-red-700 hover:text-white"
                >
                  Delete
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">Progress</p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-brand-500" style={{ width: `${buildProgress(plan)}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{buildProgress(plan)}% complete</p>
                </div>

                <div className="space-y-3">
                  {plan.resources.length === 0 ? (
                    <p className="text-sm text-slate-500">No resources added yet.</p>
                  ) : (
                    plan.resources.map((resource) => (
                      <div key={resource.id} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="font-semibold text-white">{resource.title}</p>
                            <p className="text-sm text-slate-400">{resource.authors?.join(', ')}</p>
                          </div>
                          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-300 shadow-sm">
                            {resource.status.replace('-', ' ')}
                          </span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'update_resource_status',
                                payload: { planId: plan.id, resourceId: resource.id, status: 'not-started' }
                              })
                            }
                            className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700"
                          >
                            Not started
                          </button>
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'update_resource_status',
                                payload: { planId: plan.id, resourceId: resource.id, status: 'in-progress' }
                              })
                            }
                            className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700"
                          >
                            In progress
                          </button>
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'update_resource_status',
                                payload: { planId: plan.id, resourceId: resource.id, status: 'complete' }
                              })
                            }
                            className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'remove_resource',
                                payload: { planId: plan.id, resourceId: resource.id }
                              })
                            }
                            className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-sm text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export default Plans;
