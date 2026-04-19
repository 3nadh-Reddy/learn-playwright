import { configureStore } from '@reduxjs/toolkit';
import { userapi } from './Apis/UserApi';
import { loginapi } from './Apis/LoginApi';
import {questionapi} from './Apis/QuestionApi';
import {answerapi} from './Apis/AnswerApi';
import userReducer from "./Slices/UserSlice";
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';

const userPersistConfig = {
  key: 'user',
  storage,
};

const persistedUserReducer = persistReducer(userPersistConfig, userReducer);

const store = configureStore({
  reducer: {
    [userapi.reducerPath]: userapi.reducer,
    [loginapi.reducerPath]: loginapi.reducer,
    [questionapi.reducerPath]: questionapi.reducer,
    [answerapi.reducerPath]: answerapi.reducer,
    user: persistedUserReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(userapi.middleware, loginapi.middleware, questionapi.middleware, answerapi.middleware),
});

export const persistor = persistStore(store);
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;