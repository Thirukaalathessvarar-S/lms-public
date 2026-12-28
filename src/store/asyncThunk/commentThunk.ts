import {createAsyncThunk} from '@reduxjs/toolkit'
import {getComments , getReplies , postComment , updateComment , deleteComment as deleteCommentRequest , postCommentLike} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Comment , CommentQuery , IdQuery} from '../../interfaces/types.ts'

export const fetchComments = createAsyncThunk<Comment[] , IdQuery , {rejectValue:string}>('comment/fetchComments' , async (query , {rejectWithValue})=>{
    try{
        const data = await getComments(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the questions'));
    }
})

export const fetchReplies = createAsyncThunk<Comment[] , IdQuery , {rejectValue:string}>('comment/fetchReplies' , async (query , {rejectWithValue})=>{
    try{
        const data = await getReplies(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the replies'));
    }
})

export const addComment = createAsyncThunk<Comment , CommentQuery , {rejectValue:string}>('comment/addComment' , async (query , {rejectWithValue})=>{
    try{
        const data = await postComment(query.lessonId , query.body , query.parentId , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not post the question'));
    }
})

export const deleteComment = createAsyncThunk<string , IdQuery , {rejectValue:string}>('comment/deleteComment' , async (query , {rejectWithValue})=>{
    try{
        await deleteCommentRequest(query.id , query.token);
        return query.id;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not delete the question'));
    }
})

export const likeComment = createAsyncThunk<{id:string; likesCount:number} , IdQuery , {rejectValue:string}>('comment/likeComment' , async (query , {rejectWithValue})=>{
    try{
        const data = await postCommentLike(query.id , query.token);
        return {id:query.id , likesCount:data.data.likesCount};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not like the question'));
    }
})

// an edited question waits for a staff reply again , the api sends it back changed
export const editComment = createAsyncThunk<Comment , IdQuery & {body:string} , {rejectValue:string}>('comment/editComment' , async (query , {rejectWithValue})=>{
    try{
        const data = await updateComment(query.id , query.body , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not change the comment'));
    }
})
