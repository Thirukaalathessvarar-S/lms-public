import {createAsyncThunk} from '@reduxjs/toolkit'
import {getMyReview , postReview , updateReview , deleteReview as deleteReviewRequest} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Review , ReviewBody , IdQuery , ApiError} from '../../interfaces/types.ts'

export const fetchMyReview = createAsyncThunk<Review | null , IdQuery , {rejectValue:string}>('review/fetchMyReview' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyReview(query.id , query.token);
        return data.data ?? null;
    }
    catch(err){
        if((err as ApiError).response?.status===404){
            return null;      // no review yet , that is not an error
        }
        return rejectWithValue(errorMessage(err , 'could not load your review'));
    }
})

export const addReview = createAsyncThunk<Review , {body:ReviewBody; token:string} , {rejectValue:string}>('review/addReview' , async (query , {rejectWithValue})=>{
    try{
        const data = await postReview(query.body , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not send the review'));
    }
})

export const deleteReview = createAsyncThunk<string , IdQuery , {rejectValue:string}>('review/deleteReview' , async (query , {rejectWithValue})=>{
    try{
        await deleteReviewRequest(query.id , query.token);
        return query.id;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not delete the review'));
    }
})

// a changed review waits for an admin again
export const editReview = createAsyncThunk<Review , IdQuery & {rating:number; body:string} , {rejectValue:string}>('review/editReview' , async (query , {rejectWithValue})=>{
    try{
        const data = await updateReview(query.id , {rating:query.rating , body:query.body} , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not change the review'));
    }
})

