import {createSlice} from '@reduxjs/toolkit'
import {fetchPublicCourses , fetchSuggestedCourses , fetchCategories , fetchPublicCourse , fetchPublicReviews , fetchHomeReviews , fetchTeacher , fetchPreview} from '../../asyncThunk/publicThunk.ts'
import type {PublicState} from '../../../interfaces/types.ts'

const initialState: PublicState = {
    courses:[],
    total:0,
    categories:[],
    detail:null,
    lessons:[],
    reviews:[],
    reviewTotal:0,
    homeReviews:[],
    suggested:[],
    teacher:null,
    preview:null,
    previewError:'',
    categoryError:'',
    loadingReviews:false,
    loading:true,
    error:''
}

const publicSlice = createSlice({
    name:'public',
    initialState,
    reducers:{
        clearPreview(state){
            state.preview = null;
            state.previewError = '';
        }
    },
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
            .addCase(fetchPublicReviews.pending , (state)=>{
                state.loadingReviews = true;
            })
            .addCase(fetchPublicReviews.fulfilled , (state , action)=>{
                state.loadingReviews = false;
                state.reviews = [...state.reviews , ...action.payload];
            })
            .addCase(fetchPublicReviews.rejected , (state)=>{
                state.loadingReviews = false;
            })
            .addCase(fetchSuggestedCourses.fulfilled , (state , action)=>{
                state.suggested = action.payload;
            })
            .addCase(fetchHomeReviews.fulfilled , (state , action)=>{
                state.homeReviews = action.payload;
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
            .addCase(fetchPublicCourse.pending , (state)=>{
                state.loading = true;
                state.error = '';
                state.detail = null;
            })
            .addCase(fetchPublicCourse.fulfilled , (state , action)=>{
                state.loading = false;
                state.detail = action.payload.course;
                state.lessons = action.payload.lessons;
                state.reviews = action.payload.reviews;
                state.reviewTotal = action.payload.reviewTotal;
            })
            .addCase(fetchPublicCourse.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchTeacher.pending , (state)=>{
                state.teacher = null;
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchTeacher.fulfilled , (state , action)=>{
                state.loading = false;
                state.teacher = action.payload;
            })
            .addCase(fetchTeacher.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchPreview.fulfilled , (state , action)=>{
                state.preview = action.payload;
            })
            .addCase(fetchPreview.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.previewError = action.payload ?? 'something went wrong';
            })
    },
})

export const {clearPreview} = publicSlice.actions
export default publicSlice.reducer
