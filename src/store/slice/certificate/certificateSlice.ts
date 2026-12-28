import {createSlice} from '@reduxjs/toolkit'
import {fetchMyCertificates , fetchVerifiedCertificate , downloadCertificate} from '../../asyncThunk/certificateThunk.ts'
import type {CertificateState} from '../../../interfaces/types.ts'

const initialState: CertificateState = {
    items:[],
    total:0,
    verified:null,
    loading:true,
    error:'',
    savingId:null
}

const certificateSlice = createSlice({
    name:'certificate',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(fetchMyCertificates.pending , (state)=>{
                state.loading = true;
                state.error = '';
            })
            .addCase(fetchMyCertificates.fulfilled , (state , action)=>{
                state.loading = false;
                state.items = action.payload.items;
                state.total = action.payload.total;
            })
            .addCase(fetchMyCertificates.rejected , (state , action)=>{
                if(action.meta.aborted){
                    return;      // a newer request is already loading
                }
                state.loading = false;
                state.error = action.payload ?? 'something went wrong';
            })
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
            .addCase(downloadCertificate.pending , (state , action)=>{
                state.savingId = action.meta.arg.id;
            })
            .addCase(downloadCertificate.fulfilled , (state)=>{
                state.savingId = null;
            })
            .addCase(downloadCertificate.rejected , (state)=>{
                state.savingId = null;
            })
    },
})

export default certificateSlice.reducer
