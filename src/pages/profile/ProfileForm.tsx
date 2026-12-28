import {useState} from 'react'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {saveProfile} from '../../store/asyncThunk/userThunk.ts'
import {profileSchema} from '../../validation/userSchema.ts'
import {collectErrors} from '../../utils/collectErrors.ts'
import {formatDate} from '../../utils/format.ts'
import {fullName} from '../../utils/names.ts'
import {Avatar} from '../../components/common/Avatar.tsx'
import {Badge} from '../../components/common/Badge.tsx'
import {Input} from '../../components/common/Input.tsx'
import {Button} from '../../components/common/Button.tsx'
import {ResendButton} from '../../components/button/ResendButton.tsx'
import type {ProfileErrors , ProfileField , ProfileValues} from '../../interfaces/types.ts'

export function ProfileForm(){
    const dispatch = useDispatch<AppDispatch>();
    const {accessToken , user} = useSelector((state:RootState)=>state.auth);
    const saving = useSelector((state:RootState)=>state.user.saving);
    const [errors , setErrors] = useState<ProfileErrors>({});
    const [photo , setPhoto] = useState<string>(user?.avatarUrl ?? '');

    function clearError(field:ProfileField){
        setErrors((prev)=>({...prev , [field]:''}));
    }

    async function handleSubmit(formElement:HTMLFormElement){
        const data = Object.fromEntries(new FormData(formElement));
        try{
            const values: ProfileValues = await profileSchema.validate(data , {abortEarly:false});
            setErrors({});
            await dispatch(saveProfile({body:{firstName:values.firstName , lastName:values.lastName , avatarUrl:values.avatarUrl || null} , token:accessToken ?? ''})).unwrap();
            toast.success('profile saved');
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setErrors(collectErrors(err));
                return;
            }
            toast.error(typeof err==='string' ? err : 'could not save the profile');
        }
    }

    if(!user){
        return null;
    }
    return(
        <section id="profile">
            <h1 className="mb-[24px]">Profile</h1>
            <div className="flex max-md:flex-col justify-between items-start gap-y-[24px]">
                <div className="w-[32%] max-lg:w-[38%] max-md:w-[100%] fact-panel">
                    <Avatar name={fullName(user)} url={photo} isLarge={true}></Avatar>
                    <p className="card-title wrap-anywhere">{fullName(user)}</p>
                    <p className="wrap-anywhere">{user.email}</p>
                    <div>{user.isEmailVerified ? <Badge label="Email confirmed" icon="fa-solid fa-circle-check" variant="badge-green"></Badge> : <ResendButton email={user.email}></ResendButton>}</div>
                    <p className="small-text">Student since {formatDate(user.createdAt)}</p>
                </div>
                <form noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="w-[64%] max-lg:w-[58%] max-md:w-[100%] flex flex-col gap-[20px]">
                    <div className="flex max-lg:flex-col justify-between gap-y-[20px]">
                        <div className="w-[48%] max-lg:w-[100%]"><Input label="First name" name="firstName" defaultValue={user.firstName} autoComplete="given-name" isRequired={true} error={errors.firstName} onChange={()=>clearError('firstName')}></Input></div>
                        <div className="w-[48%] max-lg:w-[100%]"><Input label="Last name" name="lastName" defaultValue={user.lastName} autoComplete="family-name" isRequired={true} error={errors.lastName} onChange={()=>clearError('lastName')}></Input></div>
                    </div>
                    <Input label="Photo link" name="avatarUrl" type="url" inputMode="url" defaultValue={user.avatarUrl ?? ''} placeholder="https://" help="Paste a link to a picture. Leave it empty to show your initials." error={errors.avatarUrl} onChange={(value)=>{clearError('avatarUrl');setPhoto(value)}}></Input>
                    <div className="flex justify-end"><Button label="Save profile" type="submit" isLoading={saving}></Button></div>
                </form>
            </div>
        </section>
    )
}
