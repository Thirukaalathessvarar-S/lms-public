import {createAsyncThunk} from '@reduxjs/toolkit'
import {getQuizzes , getQuiz , postQuizAttempt , getMyQuizAttempts , getQuizAttempt , postQuizSubmit} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import {fetchLessons} from './lessonThunk.ts'
import {fetchMyEnrollments} from './enrollmentThunk.ts'
import {fetchMyCertificates} from './certificateThunk.ts'
import type {Quiz , QuizAttempt , SubmitQuizQuery , IdQuery} from '../../interfaces/types.ts'

export const fetchQuizzes = createAsyncThunk<Quiz[] , IdQuery , {rejectValue:string}>('quiz/fetchQuizzes' , async (query , {rejectWithValue})=>{
    try{
        const data = await getQuizzes(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the quizzes'));
    }
})

export const startQuiz = createAsyncThunk<QuizAttempt , IdQuery , {rejectValue:string}>('quiz/startQuiz' , async (query , {rejectWithValue})=>{
    try{
        const data = await postQuizAttempt(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not start the quiz'));
    }
})

export const fetchMyQuizAttempts = createAsyncThunk<QuizAttempt[] , IdQuery , {rejectValue:string}>('quiz/fetchMyQuizAttempts' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyQuizAttempts(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your attempts'));
    }
})

// a passed required quiz can finish the lesson and the course , so those load again
export const submitQuiz = createAsyncThunk<QuizAttempt , SubmitQuizQuery & {courseId:string} , {rejectValue:string}>('quiz/submitQuiz' , async (query , {rejectWithValue , dispatch})=>{
    try{
        const data = await postQuizSubmit(query.attemptId , query.answers , query.token);
        dispatch(fetchLessons({id:query.courseId , token:query.token}));
        dispatch(fetchMyEnrollments({skip:0 , limit:50 , token:query.token}));
        dispatch(fetchMyCertificates({skip:0 , limit:50 , token:query.token}));
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not submit the quiz'));
    }
})

// the teacher gets the questions with the right answers , a student gets only the summary
export const fetchQuiz = createAsyncThunk<Quiz , IdQuery , {rejectValue:string}>('quiz/fetchQuiz' , async (query , {rejectWithValue})=>{
    try{
        const data = await getQuiz(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the quiz'));
    }
})

export const fetchQuizAttempt = createAsyncThunk<QuizAttempt , IdQuery , {rejectValue:string}>('quiz/fetchQuizAttempt' , async (query , {rejectWithValue})=>{
    try{
        const data = await getQuizAttempt(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the attempt'));
    }
})
