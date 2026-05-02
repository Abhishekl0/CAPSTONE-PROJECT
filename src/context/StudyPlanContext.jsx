import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const StudyPlanContext = createContext(null);

const initialState = {
  plans: [],
  recentSearch: '',
  savedResources: []
};

function reducer(state, action) {
  switch (action.type) {
    case 'load_state':
      return { ...state, ...action.payload };
    case 'set_search':
      return { ...state, recentSearch: action.payload };
    case 'create_plan':
      return { ...state, plans: [...state.plans, action.payload] };
    case 'delete_plan':
      return { ...state, plans: state.plans.filter((plan) => plan.id !== action.payload) };
    case 'add_resource':
      return {
        ...state,
        plans: state.plans.map((plan) => {
          if (plan.id !== action.payload.planId) return plan;
          const existing = plan.resources.find((item) => item.id === action.payload.resource.id);
          if (existing) return plan;
          return {
            ...plan,
            resources: [...plan.resources, { ...action.payload.resource, status: 'not-started', note: '' }]
          };
        })
      };
    case 'remove_resource':
      return {
        ...state,
        plans: state.plans.map((plan) => {
          if (plan.id !== action.payload.planId) return plan;
          return {
            ...plan,
            resources: plan.resources.filter((item) => item.id !== action.payload.resourceId)
          };
        })
      };
    case 'update_resource_status':
      return {
        ...state,
        plans: state.plans.map((plan) => {
          if (plan.id !== action.payload.planId) return plan;
          return {
            ...plan,
            resources: plan.resources.map((item) =>
              item.id === action.payload.resourceId
                ? { ...item, status: action.payload.status, note: action.payload.note ?? item.note }
                : item
            )
          };
        })
      };
    default:
      return state;
  }
}

export function StudyPlanProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('learning-path-explorer-state');
    if (saved) {
      try {
        dispatch({ type: 'load_state', payload: JSON.parse(saved) });
      } catch (error) {
        console.error('Failed to parse saved state', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('learning-path-explorer-state', JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({ state, dispatch }),
    [state, dispatch]
  );

  return <StudyPlanContext.Provider value={value}>{children}</StudyPlanContext.Provider>;
}

export function useStudyPlan() {
  const context = useContext(StudyPlanContext);
  if (!context) {
    throw new Error('useStudyPlan must be used inside StudyPlanProvider');
  }
  return context;
}
