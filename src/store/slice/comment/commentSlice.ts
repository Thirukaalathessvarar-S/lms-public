import {createSlice} from '@reduxjs/toolkit'
import {fetchComments , fetchReplies , addComment , deleteComment , likeComment , editComment} from '../../asyncThunk/commentThunk.ts'
import type {CommentState} from '../../../interfaces/types.ts'

const initialState: CommentState = {
    items:[],
    replies:[],
    loading:false,
    error:'',
    saving:false
}

const commentSlice = createSlice({
    name:'comment',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchComments.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchComments.fulfilled , (state , action)=>{
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchComments.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(fetchReplies.fulfilled , (state , action)=>{
                state.replies = action.payload;
            })
            .addCase(addComment.pending , (state)=>{
                state.saving = true;
            })
            // a reply joins the open replies , a new question goes first
            .addCase(addComment.fulfilled , (state , action)=>{
                state.saving = false;
                if(action.payload.parentId){
                    state.replies.push(action.payload);
                    return;
                }
                state.items.unshift(action.payload);
            })
            .addCase(addComment.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(deleteComment.fulfilled , (state , action)=>{
                state.items = state.items.filter((item)=>item.id!==action.payload);
                state.replies = state.replies.filter((item)=>item.id!==action.payload);
            })
            .addCase(editComment.pending , (state)=>{
                state.saving = true;
            })
            .addCase(editComment.fulfilled , (state , action)=>{
                state.saving = false;
                state.items = state.items.map((item)=>item.id===action.payload.id ? action.payload : item);
                state.replies = state.replies.map((item)=>item.id===action.payload.id ? action.payload : item);
            })
            .addCase(editComment.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(likeComment.fulfilled , (state , action)=>{
                state.items = state.items.map((item)=>item.id===action.payload.id ? {...item , likesCount:action.payload.likesCount} : item);
            })
    },
})

export default commentSlice.reducer
