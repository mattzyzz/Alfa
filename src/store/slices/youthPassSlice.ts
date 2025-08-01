import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { YouthPassProfile, Certificate, Project, CareerRoadmap, Privilege } from '@/types';

interface YouthPassState {
  profile: YouthPassProfile | null;
  certificates: Certificate[];
  projects: Project[];
  roadmap: CareerRoadmap | null;
  privileges: Privilege[];
  loading: boolean;
  error: string | null;
}

const initialState: YouthPassState = {
  profile: null,
  certificates: [],
  projects: [],
  roadmap: null,
  privileges: [],
  loading: false,
  error: null,
};

const youthPassSlice = createSlice({
  name: 'youthPass',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<YouthPassProfile>) => {
      state.profile = action.payload;
    },
    updateProfile: (state, action: PayloadAction<Partial<YouthPassProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    addCertificate: (state, action: PayloadAction<Certificate>) => {
      state.certificates.push(action.payload);
    },
    setCertificates: (state, action: PayloadAction<Certificate[]>) => {
      state.certificates = action.payload;
    },
    addProject: (state, action: PayloadAction<Project>) => {
      state.projects.push(action.payload);
    },
    updateProject: (state, action: PayloadAction<{ id: string; updates: Partial<Project> }>) => {
      const { id, updates } = action.payload;
      const projectIndex = state.projects.findIndex(project => project.id === id);
      if (projectIndex !== -1) {
        state.projects[projectIndex] = { ...state.projects[projectIndex], ...updates };
      }
    },
    setProjects: (state, action: PayloadAction<Project[]>) => {
      state.projects = action.payload;
    },
    setRoadmap: (state, action: PayloadAction<CareerRoadmap>) => {
      state.roadmap = action.payload;
    },
    updateRoadmapStep: (state, action: PayloadAction<{ stepId: string; status: 'completed' | 'in_progress' | 'planned' }>) => {
      if (state.roadmap) {
        const { stepId, status } = action.payload;
        const step = state.roadmap.steps.find(s => s.id === stepId);
        if (step) {
          step.status = status;
          // Пересчитываем процент завершения
          const completedSteps = state.roadmap.steps.filter(s => s.status === 'completed').length;
          state.roadmap.completionPercentage = (completedSteps / state.roadmap.steps.length) * 100;
        }
      }
    },
    setPrivileges: (state, action: PayloadAction<Privilege[]>) => {
      state.privileges = action.payload;
    },
    updatePrivilege: (state, action: PayloadAction<{ id: string; updates: Partial<Privilege> }>) => {
      const { id, updates } = action.payload;
      const privilegeIndex = state.privileges.findIndex(privilege => privilege.id === id);
      if (privilegeIndex !== -1) {
        state.privileges[privilegeIndex] = { ...state.privileges[privilegeIndex], ...updates };
      }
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
  setProfile,
  updateProfile,
  addCertificate,
  setCertificates,
  addProject,
  updateProject,
  setProjects,
  setRoadmap,
  updateRoadmapStep,
  setPrivileges,
  updatePrivilege,
  setLoading,
  setError,
} = youthPassSlice.actions;

export default youthPassSlice.reducer;