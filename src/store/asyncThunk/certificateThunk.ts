import {createAsyncThunk} from '@reduxjs/toolkit'
import {getMyCertificates , getVerifiedCertificate , getCertificateFile} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {EnrollmentQuery , Certificate , VerifiedCertificate , DownloadQuery} from '../../interfaces/types.ts'

export const fetchMyCertificates = createAsyncThunk<{items:Certificate[]; total:number} , EnrollmentQuery , {rejectValue:string}>('certificate/fetchMyCertificates' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyCertificates(query.skip , query.limit , query.token);
        return {items:data.data , total:data.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your certificates'));
    }
})

export const fetchVerifiedCertificate = createAsyncThunk<VerifiedCertificate , string , {rejectValue:string}>('certificate/fetchVerifiedCertificate' , async (code , {rejectWithValue})=>{
    try{
        const data = await getVerifiedCertificate(code);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'no certificate with this code'));
    }
})

// the pdf is saved through a temporary link , nothing about the file reaches the store
export const downloadCertificate = createAsyncThunk<string , DownloadQuery , {rejectValue:string}>('certificate/downloadCertificate' , async (query , {rejectWithValue})=>{
    try{
        const file = await getCertificateFile(query.id , query.token);
        const link = document.createElement('a');
        link.href = URL.createObjectURL(file);
        link.download = `certificate-${query.code}.pdf`;
        link.click();
        URL.revokeObjectURL(link.href);
        return query.id;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not download the certificate'));
    }
})

