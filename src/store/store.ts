import { combineReducers , configureStore , type UnknownAction } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'
import authReducer , {clearUser} from './slice/auth/authSlice'
import authFormReducer from './slice/auth/authFormSlice'
import userReducer from './slice/user/userSlice'
import publicReducer from './slice/public/publicSlice'
import courseReducer from './slice/course/courseSlice'
import lessonReducer from './slice/lesson/lessonSlice'
import commentReducer from './slice/comment/commentSlice'
import enrollmentReducer from './slice/enrollment/enrollmentSlice'
import reviewReducer from './slice/review/reviewSlice'
import quizReducer from './slice/quiz/quizSlice'
import assignmentReducer from './slice/assignment/assignmentSlice'
import examReducer from './slice/exam/examSlice'
import certificateReducer from './slice/certificate/certificateSlice'
import notificationReducer from './slice/notification/notificationSlice'
import batchReducer from './slice/batch/batchSlice'
import codeReducer from './slice/code/codeSlice'
import {setupAuthRefresh} from '../helpers/api_client'

const appReducer = combineReducers({
    auth:authReducer,
    authForm:authFormReducer,
    user:userReducer,
    public:publicReducer,
    course:courseReducer,
    lesson:lessonReducer,
    comment:commentReducer,
    enrollment:enrollmentReducer,
    review:reviewReducer,
    quiz:quizReducer,
    assignment:assignmentReducer,
    exam:examReducer,
    certificate:certificateReducer,
    notification:notificationReducer,
    batch:batchReducer,
    code:codeReducer
})

// a logout forgets everything of the student who was here , only the public pages keep their data
function rootReducer(state:ReturnType<typeof appReducer> | undefined , action:UnknownAction){
  if(state && clearUser.match(action)){
    return appReducer({auth:state.auth , public:state.public} , action);
  }
  return appReducer(state , action);
}

export const store = configureStore({
  reducer:rootReducer,
})

setupAuthRefresh({
  getAccessToken:()=>store.getState().auth.accessToken ?? '',
  signOut:()=>{
    store.dispatch(clearUser());
    toast.error('your login has ended, please log in again');
  }
})

let lastUser = store.getState().auth;
let lastDrafts = store.getState().quiz.drafts;
store.subscribe(()=>{
  const {auth , quiz} = store.getState();

  if(quiz.drafts!==lastDrafts){
    lastDrafts = quiz.drafts;
    try{
      localStorage.setItem('lms-public-quiz' , JSON.stringify(lastDrafts));
    }
    catch{

    }
  }

  if(auth!==lastUser){
    lastUser = auth;
    try{
      localStorage.setItem('lms-public-user' , JSON.stringify(lastUser));
    }
    catch{

    }
  }
})

// a login or logout in another tab is followed here , the only other place that reads localStorage
window.addEventListener('storage' , (event)=>{
  if(event.key!=='lms-public-user'){
    return;
  }
  window.location.reload();
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
