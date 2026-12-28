import {createAsyncThunk} from '@reduxjs/toolkit'
import {getMyEnrollments , getExams , getExam , postExamAttempt , getMyExamAttempts , getExamAttempt , putExamAnswer , getExamAnswerFile , postExamAnswerUpload , postExamSubmit} from '../../helpers/backend_helper.ts'
import {uploadFile} from './uploadFile.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Exam , ExamAttempt , ExamAnswerQuery , ExamFileQuery , IdQuery , FileLinkQuery} from '../../interfaces/types.ts'

export const fetchExams = createAsyncThunk<Exam[] , IdQuery , {rejectValue:string}>('exam/fetchExams' , async (query , {rejectWithValue})=>{
    try{
        const data = await getExams(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the exams'));
    }
})

// the start gives only the summary , the questions come with the attempt itself
export const startExam = createAsyncThunk<ExamAttempt , IdQuery , {rejectValue:string}>('exam/startExam' , async (query , {rejectWithValue})=>{
    try{
        const started = await postExamAttempt(query.id , query.token);
        const data = await getExamAttempt(started.data.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not start the exam'));
    }
})

export const fetchExamAttempt = createAsyncThunk<ExamAttempt , IdQuery , {rejectValue:string}>('exam/fetchExamAttempt' , async (query , {rejectWithValue})=>{
    try{
        const data = await getExamAttempt(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the attempt'));
    }
})

export const fetchMyExamAttempts = createAsyncThunk<ExamAttempt[] , IdQuery , {rejectValue:string}>('exam/fetchMyExamAttempts' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyExamAttempts(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your attempts'));
    }
})

// each answer is saved on the server as soon as it is picked
export const saveExamAnswer = createAsyncThunk<ExamAnswerQuery , ExamAnswerQuery , {rejectValue:string}>('exam/saveExamAnswer' , async (query , {rejectWithValue})=>{
    try{
        await putExamAnswer(query.attemptId , query.questionId , query.answer , query.token);
        return query;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not save the answer'));
    }
})

export const submitExam = createAsyncThunk<ExamAttempt , IdQuery , {rejectValue:string}>('exam/submitExam' , async (query , {rejectWithValue})=>{
    try{
        const data = await postExamSubmit(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not submit the exam'));
    }
})

// the staff get the pool with the right answers , a student gets when it opens for them
export const fetchExam = createAsyncThunk<Exam , IdQuery , {rejectValue:string}>('exam/fetchExam' , async (query , {rejectWithValue})=>{
    try{
        const data = await getExam(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the exam'));
    }
})

// new files go to the bucket first , then the answer holds the kept and the new ones
export const saveExamFiles = createAsyncThunk<ExamAnswerQuery , ExamFileQuery , {rejectValue:string}>('exam/saveExamFiles' , async (query , {rejectWithValue})=>{
    try{
        const uploaded = [];
        for(const file of query.newFiles){
            uploaded.push(await uploadFile(file , (announced)=>postExamAnswerUpload(query.attemptId , query.questionId , announced , query.token)));
        }
        const answer = {files:[...query.files , ...uploaded]};
        await putExamAnswer(query.attemptId , query.questionId , answer , query.token);
        return {attemptId:query.attemptId , questionId:query.questionId , answer , token:query.token};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not upload the file'));
    }
})

export const openExamFile = createAsyncThunk<string , FileLinkQuery , {rejectValue:string}>('exam/openExamFile' , async (query , {rejectWithValue})=>{
    try{
        const data = await getExamAnswerFile(query.id , query.file.key , query.token);
        window.open(data.data.downloadUrl , '_blank');
        return data.data.downloadUrl;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not open the file'));
    }
})

// an exam opened from a notification does not say its course , the joined courses are searched one by one
export const findExamCourse = createAsyncThunk<string , IdQuery , {rejectValue:string}>('exam/findExamCourse' , async (query , {rejectWithValue})=>{
    try{
        const enrollments = await getMyEnrollments(0 , 50 , query.token);
        for(const enrollment of enrollments.data){
            const exams = await getExams(enrollment.courseId , query.token);
            if(exams.data.some((exam:Exam)=>exam.id===query.id)){
                return enrollment.courseId;
            }
        }
        return '';
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not find the course of this exam'));
    }
})
