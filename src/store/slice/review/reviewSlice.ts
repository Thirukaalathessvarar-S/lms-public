import {createSlice} from '@reduxjs/toolkit'
import {fetchMyReview , addReview , deleteReview , editReview} from '../../asyncThunk/reviewThunk.ts'
import type {ReviewState} from '../../../interfaces/types.ts'

const initialState: ReviewState = {
    mine:null,
    loading:false,
    error:'',
    saving:false,
    savingId:null
}

const reviewSlice = createSlice({
    name:'review',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchMyReview.pending , (state)=>{
                state.loading = true;
                state.error = '';
                state.mine = null;
            })
            .addCase(fetchMyReview.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchMyReview.fulfilled , (state , action)=>{
                state.loading = false;
                state.mine = action.payload;
            })
            .addCase(addReview.pending , (state)=>{
                state.saving = true;
            })
            .addCase(addReview.fulfilled , (state , action)=>{
                state.saving = false;
                state.mine = action.payload;
            })
            .addCase(addReview.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(editReview.pending , (state)=>{
                state.saving = true;
            })
            .addCase(editReview.fulfilled , (state , action)=>{
                state.saving = false;
                state.mine = action.payload;
            })
            .addCase(editReview.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(deleteReview.fulfilled , (state)=>{
                state.mine = null;
            })
    },
})

export default reviewSlice.reducer
