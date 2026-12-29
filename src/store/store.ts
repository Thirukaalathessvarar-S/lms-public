import {combineReducers , configureStore} from '@reduxjs/toolkit'
import publicReducer from './slice/public/publicSlice'
import certificateReducer from './slice/certificate/certificateSlice'

// the public site only reads , nobody logs in here
const rootReducer = combineReducers({
    public:publicReducer,
    certificate:certificateReducer
})

export const store = configureStore({
  reducer:rootReducer,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
