import {createSlice} from '@reduxjs/toolkit'
import {fetchExams , fetchExamChecklist , findExamCourse , startExam , fetchExamAttempt , fetchMyExamAttempts , saveExamAnswer , submitExam , fetchExam , saveExamFiles} from '../../asyncThunk/examThunk.ts'
import type {ExamState} from '../../../interfaces/types.ts'

const initialState: ExamState = {
    checklist:null,
    items:[],
    detail:null,
    attempt:null,
    attempts:[],
    courseId:'',
    loading:false,
    error:'',
    saving:false,
    savingIds:[],
    failedIds:[]
}

const examSlice = createSlice({
    name:'exam',
    initialState,
    reducers:{
        closeExamAttempt(state){
            state.attempt = null;
        },
        closeExam(state){
            state.checklist = null;
            state.detail = null;
            state.attempt = null;
            state.attempts = [];
            state.courseId = '';
            state.error = '';
            state.savingIds = [];
            state.failedIds = [];
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(fetchExams.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchExams.fulfilled , (state , action)=>{
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchExams.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchExamChecklist.fulfilled , (state , action)=>{
                state.checklist = action.payload;
            })
            .addCase(fetchExam.fulfilled , (state , action)=>{
                state.detail = action.payload;
            })
            .addCase(fetchExam.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(saveExamFiles.pending , (state , action)=>{
                state.savingIds.push(action.meta.arg.questionId);
                state.failedIds = state.failedIds.filter((id)=>id!==action.meta.arg.questionId);
            })
            .addCase(findExamCourse.fulfilled , (state , action)=>{
                state.courseId = action.payload;
            })
            .addCase(saveExamFiles.fulfilled , (state , action)=>{
                const index = state.savingIds.indexOf(action.payload.questionId);
                state.savingIds.splice(index , 1);
                if(!state.attempt?.questions){
                    return;
                }
                state.attempt.questions = state.attempt.questions.map((question)=>question.id===action.payload.questionId ? {...question , answer:action.payload.answer} : question);
            })
            .addCase(saveExamFiles.rejected , (state , action)=>{
                const index = state.savingIds.indexOf(action.meta.arg.questionId);
                state.savingIds.splice(index , 1);
                state.failedIds.push(action.meta.arg.questionId);
            })
            .addCase(startExam.pending , (state)=>{
                state.saving = true;
            })
            .addCase(startExam.fulfilled , (state , action)=>{
                state.saving = false;
                state.attempt = action.payload;
            })
            .addCase(startExam.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(fetchExamAttempt.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchExamAttempt.fulfilled , (state , action)=>{
                state.attempt = action.payload;
            })
            .addCase(fetchMyExamAttempts.fulfilled , (state , action)=>{
                state.attempts = action.payload;
            })
            // the pick shows at once , the savingIds and failedIds say if the server has it
            .addCase(saveExamAnswer.pending , (state , action)=>{
                const {questionId , answer} = action.meta.arg;
                state.savingIds.push(questionId);
                state.failedIds = state.failedIds.filter((id)=>id!==questionId);
                if(state.attempt?.questions){
                    state.attempt.questions = state.attempt.questions.map((question)=>question.id===questionId ? {...question , answer} : question);
                }
            })
            .addCase(saveExamAnswer.fulfilled , (state , action)=>{
                const index = state.savingIds.indexOf(action.payload.questionId);
                state.savingIds.splice(index , 1);
            })
            .addCase(saveExamAnswer.rejected , (state , action)=>{
                const index = state.savingIds.indexOf(action.meta.arg.questionId);
                state.savingIds.splice(index , 1);
                state.failedIds.push(action.meta.arg.questionId);
            })
            .addCase(submitExam.pending , (state)=>{
                state.saving = true;
            })
            .addCase(submitExam.fulfilled , (state , action)=>{
                state.saving = false;
                state.attempt = action.payload;
                state.attempts = [action.payload , ...state.attempts.filter((item)=>item.id!==action.payload.id)];
            })
            .addCase(submitExam.rejected , (state)=>{
                state.saving = false;
            })
    },
})

export const {closeExamAttempt , closeExam} = examSlice.actions
export default examSlice.reducer
