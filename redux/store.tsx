import { configureStore } from "@reduxjs/toolkit";
import counterReducer from './slices/counterSlice';
import userReducer from './slices/userSlice';
import { thunk } from "redux-thunk";

export const store = configureStore({
    reducer:{
        counter: counterReducer,
        users: userReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

