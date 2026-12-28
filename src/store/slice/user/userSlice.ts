import {createSlice} from '@reduxjs/toolkit'
import {fetchMe , saveProfile , changePassword} from '../../asyncThunk/userThunk.ts'
import type {UserState} from '../../../interfaces/types.ts'

const initialState: UserState = {
    me:null,
    loading:false,
    error:'',
    saving:false,
    savingId:null
}

const userSlice = createSlice({
    name:'user',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchMe.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchMe.fulfilled , (state , action)=>{
                state.loading = false;
                state.me = action.payload;
            })
            .addCase(fetchMe.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
            .addCase(saveProfile.pending , (state)=>{
                state.saving = true;
            })
            .addCase(saveProfile.fulfilled , (state , action)=>{
                state.saving = false;
                state.me = action.payload;
            })
            .addCase(saveProfile.rejected , (state)=>{
                state.saving = false;
            })
            .addCase(changePassword.pending , (state)=>{
                state.saving = true;
            })
            .addCase(changePassword.fulfilled , (state)=>{
                state.saving = false;
            })
            .addCase(changePassword.rejected , (state)=>{
                state.saving = false;
            })
    },
})

export default userSlice.reducer
