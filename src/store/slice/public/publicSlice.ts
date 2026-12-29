import {createSlice} from '@reduxjs/toolkit'
import {fetchPublicCourses , fetchCategories , fetchHomeReviews , fetchTestimonials} from '../../asyncThunk/publicThunk.ts'
import type {PublicState} from '../../../interfaces/types.ts'

const initialState: PublicState = {
    courses:[],
    total:0,
    categories:[],
    homeReviews:[],
    testimonials:[],
    categoryError:'',
    loading:true,
    error:''
}

const publicSlice = createSlice({
    name:'public',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchPublicCourses.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchPublicCourses.fulfilled , (state , action)=>{
                state.loading = false;
                state.courses = action.payload.items;
                state.total = action.payload.total;
            })
            .addCase(fetchPublicCourses.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchHomeReviews.fulfilled , (state , action)=>{
                state.homeReviews = action.payload;
            })
            .addCase(fetchTestimonials.fulfilled , (state , action)=>{
                state.testimonials = action.payload;
            })
            // the section hides when they cannot be loaded
            .addCase(fetchTestimonials.rejected , (state , action)=>{
                if(!action.meta.aborted){
                    state.testimonials = [];
                }
            })
            .addCase(fetchCategories.pending , (state)=>{
                state.categoryError = '';
            })
            .addCase(fetchCategories.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.categoryError = action.payload ?? 'something went wrong';
            })
            .addCase(fetchCategories.fulfilled , (state , action)=>{
                state.categories = action.payload;
            })
    },
})

export default publicSlice.reducer
