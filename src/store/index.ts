import { configureStore } from '@reduxjs/toolkit';
import userSlice from './slices/userSlice';
import aiSlice from './slices/aiSlice';
import gridSlice from './slices/gridSlice';
import youthPassSlice from './slices/youthPassSlice';
import alfaCoinSlice from './slices/alfaCoinSlice';

export const store = configureStore({
  reducer: {
    user: userSlice,
    ai: aiSlice,
    grid: gridSlice,
    youthPass: youthPassSlice,
    alfaCoin: alfaCoinSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;