import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GridActivity, GridTeam, GridMember } from '@/types';

interface GridState {
  activities: GridActivity[];
  currentActivity: GridActivity | null;
  userTeams: GridTeam[];
  leaderboard: GridMember[];
  loading: boolean;
  error: string | null;
  filters: {
    type: string[];
    difficulty: string[];
    status: string[];
  };
}

const initialState: GridState = {
  activities: [],
  currentActivity: null,
  userTeams: [],
  leaderboard: [],
  loading: false,
  error: null,
  filters: {
    type: [],
    difficulty: [],
    status: [],
  },
};

const gridSlice = createSlice({
  name: 'grid',
  initialState,
  reducers: {
    setActivities: (state, action: PayloadAction<GridActivity[]>) => {
      state.activities = action.payload;
    },
    addActivity: (state, action: PayloadAction<GridActivity>) => {
      state.activities.push(action.payload);
    },
    updateActivity: (state, action: PayloadAction<{ id: string; updates: Partial<GridActivity> }>) => {
      const { id, updates } = action.payload;
      const activityIndex = state.activities.findIndex(activity => activity.id === id);
      if (activityIndex !== -1) {
        state.activities[activityIndex] = { ...state.activities[activityIndex], ...updates };
      }
    },
    setCurrentActivity: (state, action: PayloadAction<GridActivity | null>) => {
      state.currentActivity = action.payload;
    },
    joinActivity: (state, action: PayloadAction<string>) => {
      const activityId = action.payload;
      const activity = state.activities.find(a => a.id === activityId);
      if (activity) {
        activity.participants += 1;
      }
    },
    setUserTeams: (state, action: PayloadAction<GridTeam[]>) => {
      state.userTeams = action.payload;
    },
    updateTeamScore: (state, action: PayloadAction<{ teamId: string; score: number }>) => {
      const { teamId, score } = action.payload;
      const team = state.userTeams.find(t => t.id === teamId);
      if (team) {
        team.score = score;
      }
    },
    setLeaderboard: (state, action: PayloadAction<GridMember[]>) => {
      state.leaderboard = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<GridState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setActivities,
  addActivity,
  updateActivity,
  setCurrentActivity,
  joinActivity,
  setUserTeams,
  updateTeamScore,
  setLeaderboard,
  setFilters,
  setLoading,
  setError,
} = gridSlice.actions;

export default gridSlice.reducer;