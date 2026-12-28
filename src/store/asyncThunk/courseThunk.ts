import {createAsyncThunk} from '@reduxjs/toolkit'
import {getCourse} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Course , IdQuery} from '../../interfaces/types.ts'

export const fetchCourse = createAsyncThunk<Course , IdQuery , {rejectValue:string}>('course/fetchCourse' , async (query , {rejectWithValue})=>{
    try{
        const data = await getCourse(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the course'));
    }
})

