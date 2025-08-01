import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AIMessage, AIGoal, AITask } from '@/types';

interface AIState {
  messages: AIMessage[];
  goals: AIGoal[];
  currentGoal: AIGoal | null;
  isTyping: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AIState = {
  messages: [],
  goals: [],
  currentGoal: null,
  isTyping: false,
  loading: false,
  error: null,
};

const aiSlice = createSlice({
  name: 'ai',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<AIMessage>) => {
      state.messages.push(action.payload);
    },
    setMessages: (state, action: PayloadAction<AIMessage[]>) => {
      state.messages = action.payload;
    },
    setIsTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    addGoal: (state, action: PayloadAction<AIGoal>) => {
      state.goals.push(action.payload);
    },
    updateGoal: (state, action: PayloadAction<{ id: string; updates: Partial<AIGoal> }>) => {
      const { id, updates } = action.payload;
      const goalIndex = state.goals.findIndex(goal => goal.id === id);
      if (goalIndex !== -1) {
        state.goals[goalIndex] = { ...state.goals[goalIndex], ...updates };
      }
    },
    setCurrentGoal: (state, action: PayloadAction<AIGoal | null>) => {
      state.currentGoal = action.payload;
    },
    updateTask: (state, action: PayloadAction<{ goalId: string; taskId: string; updates: Partial<AITask> }>) => {
      const { goalId, taskId, updates } = action.payload;
      const goal = state.goals.find(g => g.id === goalId);
      if (goal) {
        const taskIndex = goal.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
          goal.tasks[taskIndex] = { ...goal.tasks[taskIndex], ...updates };
        }
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const {
  addMessage,
  setMessages,
  setIsTyping,
  addGoal,
  updateGoal,
  setCurrentGoal,
  updateTask,
  setLoading,
  setError,
  clearMessages,
} = aiSlice.actions;

export default aiSlice.reducer;