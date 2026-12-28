import {createAsyncThunk} from '@reduxjs/toolkit'
import {getAssignments , getAssignment , getMySubmission , putSubmission , postSubmissionUpload , postSubmissionSubmit , getSubmissionFile} from '../../helpers/backend_helper.ts'
import {uploadFile} from './uploadFile.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Assignment , Submission , SaveSubmissionQuery , FileLinkQuery , IdQuery , ApiError} from '../../interfaces/types.ts'

export const fetchAssignments = createAsyncThunk<Assignment[] , IdQuery , {rejectValue:string}>('assignment/fetchAssignments' , async (query , {rejectWithValue})=>{
    try{
        const data = await getAssignments(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the assignments'));
    }
})

// the assignment and the student's own work on it
export const fetchAssignment = createAsyncThunk<{assignment:Assignment; submission:Submission | null} , IdQuery & {isStudent:boolean} , {rejectValue:string}>('assignment/fetchAssignment' , async (query , {rejectWithValue})=>{
    try{
        const data = await getAssignment(query.id , query.token);
        let submission: Submission | null = null;
        if(query.isStudent){
            try{
                const saved = await getMySubmission(query.id , query.token);
                submission = saved.data ?? null;
            }
            catch(err){
                if((err as ApiError).response?.status!==404){
                    throw err;
                }
            }
        }
        return {assignment:data.data , submission};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the assignment'));
    }
})

// new files go to the bucket first , the draft is saved with them , then handed in when asked
export const saveSubmission = createAsyncThunk<Submission , SaveSubmissionQuery , {rejectValue:string}>('assignment/saveSubmission' , async (query , {rejectWithValue})=>{
    try{
        const uploaded = [];
        for(const file of query.newFiles){
            uploaded.push(await uploadFile(file , (announced)=>postSubmissionUpload(query.assignmentId , announced , query.token)));
        }
        const data = await putSubmission(query.assignmentId , query.textAnswer , [...query.files , ...uploaded] , query.token);
        if(!query.isSubmit){
            return data.data;
        }
        const submitted = await postSubmissionSubmit(query.assignmentId , query.token);
        return submitted.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not save your answer'));
    }
})

// a handed in file opens through a short-lived signed link
export const openSubmissionFile = createAsyncThunk<string , FileLinkQuery , {rejectValue:string}>('assignment/openSubmissionFile' , async (query , {rejectWithValue})=>{
    try{
        const data = await getSubmissionFile(query.id , query.file.key , query.token);
        window.open(data.data.downloadUrl , '_blank');
        return data.data.downloadUrl;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not open the file'));
    }
})
