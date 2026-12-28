import {createAsyncThunk} from '@reduxjs/toolkit'
import {getLessons , getLesson , updateProgress} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import {fetchMyEnrollments} from './enrollmentThunk.ts'
import {fetchMyCertificates} from './certificateThunk.ts'
import type {Lesson , ProgressQuery , ProgressResult , IdQuery} from '../../interfaces/types.ts'

export const fetchLessons = createAsyncThunk<Lesson[] , IdQuery , {rejectValue:string}>('lesson/fetchLessons' , async (query , {rejectWithValue})=>{
    try{
        const data = await getLessons(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the lessons'));
    }
})

// opening a lesson also starts its progress on the server
export const fetchLesson = createAsyncThunk<Lesson , IdQuery , {rejectValue:string}>('lesson/fetchLesson' , async (query , {rejectWithValue})=>{
    try{
        const data = await getLesson(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not open the lesson'));
    }
})

// a finished video unlocks the next lesson and can finish the course , so those load again
export const saveProgress = createAsyncThunk<ProgressResult , ProgressQuery , {rejectValue:string}>('lesson/saveProgress' , async (query , {rejectWithValue , dispatch})=>{
    try{
        const data = await updateProgress(query.lessonId , query.fromSeconds , query.toSeconds , query.token);
        if(data.data.completedAt){
            dispatch(fetchLessons({id:query.courseId , token:query.token}));
            dispatch(fetchMyEnrollments({skip:0 , limit:50 , token:query.token}));
            dispatch(fetchMyCertificates({skip:0 , limit:50 , token:query.token}));
        }
        return {lessonId:query.lessonId , progress:data.data};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not save the progress'));
    }
})

