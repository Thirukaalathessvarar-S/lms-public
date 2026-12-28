import {createSlice} from '@reduxjs/toolkit'
import {loginUser} from '../../asyncThunk/authThunk.ts'
import {fetchMe , saveProfile} from '../../asyncThunk/userThunk.ts'
import type {Auth} from '../../../interfaces/types.ts'

function loadUser(): Auth {
    try{
        return JSON.parse(localStorage.getItem('lms-public-user') ?? 'null') ?? {accessToken:null , user:null};
    }
    catch{
        return {accessToken:null , user:null};
    }
}

const initialState: Auth = loadUser();

const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        clearUser(){
            return {accessToken:null , user:null};
        }
    },
    extraReducers:(builder)=>{
        builder
            .addCase(loginUser.fulfilled , (state , action)=>{
                state.accessToken = action.payload.accessToken;
                state.user = action.payload.user;
            })
            // the profile is the newest copy of the user , the header and the sidebar read it from here
            .addCase(fetchMe.fulfilled , (state , action)=>{
                state.user = action.payload;
            })
            .addCase(saveProfile.fulfilled , (state , action)=>{
                state.user = action.payload;
            })
    },
})

export const {clearUser} = authSlice.actions
export default authSlice.reducer
