import {createAsyncThunk} from '@reduxjs/toolkit'
import {getVerifiedCertificate} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {VerifiedCertificate} from '../../interfaces/types.ts'

export const fetchVerifiedCertificate = createAsyncThunk<VerifiedCertificate , string , {rejectValue:string}>('certificate/fetchVerifiedCertificate' , async (code , {rejectWithValue})=>{
    try{
        const data = await getVerifiedCertificate(code);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'no certificate with this code'));
    }
})
