import { combineReducers, configureStore } from '@reduxjs/toolkit';
import uiReducer from './ui.store';
import userReducer from './user.store';

const rootReducer = combineReducers({
  ui: uiReducer,
  user: userReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState: preloadedState as RootState | undefined,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];

export default makeStore;
