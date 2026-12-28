import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchMe} from '../store/asyncThunk/userThunk.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {ProfileForm} from './profile/ProfileForm.tsx'
import {PasswordForm} from './profile/PasswordForm.tsx'

export function Profile(){
    usePageTitle('Profile');
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';

    useEffect(()=>{
        const request = dispatch(fetchMe(token));
        return ()=>{
            request.abort();
        };
    },[token])

    return(
        <div className="flex flex-col gap-[48px]">
            <ProfileForm></ProfileForm>
            <PasswordForm></PasswordForm>
        </div>
    )
}
