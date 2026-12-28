import {createSlice} from '@reduxjs/toolkit'
import {fetchAssignments , fetchAssignment , saveSubmission} from '../../asyncThunk/assignmentThunk.ts'
import type {AssignmentState} from '../../../interfaces/types.ts'

const initialState: AssignmentState = {
    items:[],
    detail:null,
    submission:null,
    loading:false,
    error:'',
    saving:false,
    savingId:null
}

const assignmentSlice = createSlice({
    name:'assignment',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchAssignments.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchAssignments.fulfilled , (state , action)=>{
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchAssignments.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchAssignment.pending , (state)=>{
                state.loading = true;
                state.error = '';
                state.detail = null;
                state.submission = null;
            })
            .addCase(fetchAssignment.fulfilled , (state , action)=>{
                state.loading = false;
                state.detail = action.payload.assignment;
                state.submission = action.payload.submission;
            })
            .addCase(fetchAssignment.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(saveSubmission.pending , (state)=>{
                state.saving = true;
            })
            .addCase(saveSubmission.fulfilled , (state , action)=>{
                state.saving = false;
                state.submission = action.payload;
            })
            .addCase(saveSubmission.rejected , (state)=>{
                state.saving = false;
            })
    },
})

export default assignmentSlice.reducer
