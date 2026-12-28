import {createSlice} from '@reduxjs/toolkit'
import {loginUser , registerUser , forgotPassword , resetPassword , verifyEmail , resendVerification} from '../../asyncThunk/authThunk.ts'
import type {AuthState} from '../../../interfaces/types.ts'

const initialState: AuthState = {
    loading:false,
    error:'',
    message:''
}

const authFormSlice = createSlice({
    name:'authForm',
    initialState,
    reducers:{
        clearAuthMessage(state){
            state.error = '';
            state.message = '';
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(loginUser.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(loginUser.fulfilled , (state)=>{
                state.loading = false;
            })
            .addCase(loginUser.rejected , (state , action)=>{
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(registerUser.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(registerUser.fulfilled , (state)=>{
                state.loading = false;
                state.message = 'account created, check your email to verify it';
            })
            .addCase(registerUser.rejected , (state , action)=>{
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(forgotPassword.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(forgotPassword.fulfilled , (state , action)=>{
                state.loading = false;
                state.message = action.payload;
            })
            .addCase(forgotPassword.rejected , (state , action)=>{
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(resetPassword.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(resetPassword.fulfilled , (state , action)=>{
                state.loading = false;
                state.message = action.payload;
            })
            .addCase(resetPassword.rejected , (state , action)=>{
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(verifyEmail.pending , (state)=>{
                state.loading = true;
                state.error = '';
                state.message = '';
            })
            .addCase(verifyEmail.fulfilled , (state , action)=>{
                state.loading = false;
                state.message = action.payload;
            })
            .addCase(verifyEmail.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(resendVerification.fulfilled , (state , action)=>{
                state.message = action.payload;
            })
            .addCase(resendVerification.rejected , (state , action)=>{
                state.error = action.payload ?? 'something went wrong';
            })
    },
})

export const {clearAuthMessage} = authFormSlice.actions
export default authFormSlice.reducer
