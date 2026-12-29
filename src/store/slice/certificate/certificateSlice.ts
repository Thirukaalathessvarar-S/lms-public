import {createSlice} from '@reduxjs/toolkit'
import {fetchVerifiedCertificate} from '../../asyncThunk/certificateThunk.ts'
import type {CertificateState} from '../../../interfaces/types.ts'

const initialState: CertificateState = {
    verified:null,
    loading:true,
    error:''
}

const certificateSlice = createSlice({
    name:'certificate',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchVerifiedCertificate.pending , (state)=>{
                state.loading = true;
                state.error = '';
                state.verified = null;
            })
            .addCase(fetchVerifiedCertificate.fulfilled , (state , action)=>{
                state.loading = false;
                state.verified = action.payload;
            })
            .addCase(fetchVerifiedCertificate.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
    },
})

export default certificateSlice.reducer
