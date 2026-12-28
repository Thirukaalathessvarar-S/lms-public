import {createSlice} from '@reduxjs/toolkit'
import {fetchCourse} from '../../asyncThunk/courseThunk.ts'
import type {CourseState} from '../../../interfaces/types.ts'

const initialState: CourseState = {
    detail:null,
    loading:false,
    error:'',
    saving:false,
    savingId:null
}

const courseSlice = createSlice({
    name:'course',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchCourse.pending , (state)=>{
                state.error = '';
            })
            .addCase(fetchCourse.fulfilled , (state , action)=>{
                state.detail = action.payload;
            })
            .addCase(fetchCourse.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.error = action.payload ?? 'something went wrong';
            })
    },
})

export default courseSlice.reducer
