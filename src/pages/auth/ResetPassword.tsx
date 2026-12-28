import {useEffect , useState} from 'react'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearAuthMessage} from '../../store/slice/auth/authFormSlice.ts'
import {clearUser} from '../../store/slice/auth/authSlice.ts'
import {resetPassword} from '../../store/asyncThunk/authThunk.ts'
import {resetSchema} from '../../validation/authSchema.ts'
import {collectErrors} from '../../utils/collectErrors.ts'
import {staffLink} from '../../utils/links.ts'
import {takeHashToken} from '../../utils/hashToken.ts'
import usePageTitle from '../../hooks/UsePageTitle.ts'
import {AuthPanel} from '../../components/common/AuthPanel.tsx'
import {PasswordInput} from '../../components/common/PasswordInput.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import signinPhoto from '../../assets/images/auth-side-signin.jpg'
import type {ResetErrors , ResetField , ResetValues} from '../../interfaces/types.ts'

export function ResetPassword(){
    usePageTitle('New password');
    const dispatch = useDispatch<AppDispatch>();
    const {loading , error} = useSelector((state:RootState)=>state.authForm);
    const [errors , setErrors] = useState<ResetErrors>({});
    const [token] = useState<string>(takeHashToken);
    const [isDone , setDone] = useState<boolean>(false);

    useEffect(()=>{
        dispatch(clearAuthMessage());
    },[])

    function clearError(field:ResetField){
        setErrors((prev)=>({...prev , [field]:''}));
    }

    // a new password ends every login of the account , this browser too
    async function savePassword(values:ResetValues){
        try{
            await dispatch(resetPassword({token , newPassword:values.newPassword})).unwrap();
            dispatch(clearUser());
            setDone(true);
            toast.success('password changed');
        }
        catch{
            return;     // the message shows above the button
        }
    }

    async function handleSubmit(formElement:HTMLFormElement){
        const data = Object.fromEntries(new FormData(formElement));
        try{
            const values: ResetValues = await resetSchema.validate(data , {abortEarly:false});
            setErrors({});
            savePassword(values);
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setErrors(collectErrors(err));
                return;
            }
            throw err;
        }
    }

    return(
        <AuthPanel title="Almost there" text="Choose a password you do not use anywhere else." image={signinPhoto} alt="A student working at a desk">
            <h1>{isDone ? 'Your Password Is Changed' : 'Choose a New Password'}</h1>
            {isDone &&
                <>
                    <p>Log in with the new password. Older logins on other devices have ended.</p>
                    <div className="flex flex-wrap gap-[12px]"><LinkButton to="/login" label="Log in"></LinkButton><LinkButton to={staffLink('/login')} label="Staff log in" variant="btn-quiet" isOutside={true}></LinkButton></div>
                </>
            }
            {!isDone && token==='' &&
                <>
                    <p>This link is not complete. Open the link from the email again, or ask for a new one.</p>
                    <div><LinkButton to="/forgot-password" label="Ask for a new link"></LinkButton></div>
                </>
            }
            {!isDone && token!=='' &&
                <form noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="flex flex-col gap-[20px]">
                    <PasswordInput label="New password" name="newPassword" autoComplete="new-password" help="At least 8 characters" isRequired={true} error={errors.newPassword} onChange={()=>clearError('newPassword')}></PasswordInput>
                    <PasswordInput label="Confirm password" name="confirmPassword" autoComplete="new-password" isRequired={true} error={errors.confirmPassword} onChange={()=>clearError('confirmPassword')}></PasswordInput>
                    <ErrorText message={error}></ErrorText>
                    <div className="flex flex-wrap justify-end gap-[12px]">
                        {error!=='' && <LinkButton to="/forgot-password" label="Ask for a new link" variant="btn-quiet"></LinkButton>}
                        <Button label="Save password" type="submit" isLoading={loading}></Button>
                    </div>
                </form>
            }
        </AuthPanel>
    )
}
