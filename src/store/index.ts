import createSagaMiddleware from "redux-saga";
import { servicesWatcher } from "./sagas";
import { configureStore } from "@reduxjs/toolkit";
import { servicesReducer } from "./reducer";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    services: servicesReducer,
    // другие редьюсеры
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});

sagaMiddleware.run(servicesWatcher);

// ✅ Экспорт типов для использования в компонентах
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
