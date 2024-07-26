import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer.ts";
import { payloadApi } from "./services/payloadApi.ts";

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(payloadApi.middleware),
});

export default store;

export type AppDispatch = typeof store.dispatch;
