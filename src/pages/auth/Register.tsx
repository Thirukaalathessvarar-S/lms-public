import {useEffect , useState} from 'react'
import * as yup from 'yup'
import {Link , Navigate , useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearAuthMessage} from '../../store/slice/auth/authFormSlice.ts'
import {loginUser , registerUser} from '../../store/asyncThunk/authThunk.ts'
import {registerSchema} from '../../validation/authSchema.ts'
import {collectErrors} from '../../utils/collectErrors.ts'
import {loginPath , safeNext} from '../../utils/links.ts'
import usePageTitle from '../../hooks/UsePageTitle.ts'
import {AuthPanel} from '../../components/common/AuthPanel.tsx'
import {ResendButton} from '../../components/button/ResendButton.tsx'
import {Input} from '../../components/common/Input.tsx'
import {PasswordInput} from '../../components/common/PasswordInput.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import signupPhoto from '../../assets/images/auth-side-signup.jpg'
import type {RegisterErrors , RegisterField , RegisterValues} from '../../interfaces/types.ts'

export function Register(){
    usePageTitle('Sign up');
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams] = useSearchParams();
    const next = searchParams.get('next');
    const token = useSelector((state:RootState)=>state.auth.accessToken);
    const {loading , error} = useSelector((state:RootState)=>state.authForm);
    const [errors , setErrors] = useState<RegisterErrors>({});
    const [sentTo , setSentTo] = useState<string>('');

    useEffect(()=>{
        dispatch(clearAuthMessage());
    },[])

    function clearError(field:RegisterField){
        setErrors((prev)=>({...prev , [field]:''}));
    }

    // the new account is logged in at once , the email link comes later
    async function createAccount(values:RegisterValues){
        try{
            await dispatch(registerUser(values)).unwrap();
            setSentTo(values.email);
            await dispatch(loginUser({email:values.email , password:values.password})).unwrap();
        }
        catch{
            return;     // the message shows above the button
        }
    }

    async function handleSubmit(formElement:HTMLFormElement){
        const data = Object.fromEntries(new FormData(formElement));
        try{
            const values: RegisterValues = await registerSchema.validate(data , {abortEarly:false});
            setErrors({});
            createAccount(values);
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setErrors(collectErrors(err));
                return;
            }
            throw err;
        }
    }

    if(token && sentTo===''){
        return <Navigate to={safeNext(next)} replace={true}></Navigate>
    }

    return(
        <AuthPanel title="Start with one lesson" text="A free account opens every free course." image={signupPhoto} alt="Students learning together">
            {sentTo!=='' ?
                <>
                    <i className="fa-solid fa-envelope-open-text teak-icon cover-icon"></i>
                    <h1>Check Your Email</h1>
                    <p className="wrap-anywhere">We sent a link to <span className="label">{sentTo}</span>. Open it to confirm your email, then you can join courses.</p>
                    <div className="flex flex-wrap gap-[12px]">
                        {next ? <LinkButton to={safeNext(next)} label="Back to the course"></LinkButton> : <LinkButton to="/courses" label="Browse courses"></LinkButton>}
                        <ResendButton email={sentTo}></ResendButton>
                    </div>
                </>
                : <>
                    <div>
                        <h1>Create Your Account</h1>
                        <p className="mt-[8px]">Already have one? <Link to={next ? loginPath(safeNext(next)) : '/login'} className="link">Log in</Link></p>
                    </div>
                    <form noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="flex flex-col gap-[20px]">
                        <div className="flex max-sm:flex-col justify-between gap-y-[20px]">
                            <div className="w-[48%] max-sm:w-[100%]"><Input label="First name" name="firstName" autoComplete="given-name" isRequired={true} error={errors.firstName} onChange={()=>clearError('firstName')}></Input></div>
                            <div className="w-[48%] max-sm:w-[100%]"><Input label="Last name" name="lastName" autoComplete="family-name" isRequired={true} error={errors.lastName} onChange={()=>clearError('lastName')}></Input></div>
                        </div>
                        <Input label="Email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" isRequired={true} error={errors.email} onChange={()=>clearError('email')}></Input>
                        <PasswordInput label="Password" name="password" autoComplete="new-password" help="At least 8 characters" isRequired={true} error={errors.password} onChange={()=>clearError('password')}></PasswordInput>
                        <ErrorText message={error}></ErrorText>
                        <div className="flex justify-end"><Button label="Create account" type="submit" isLoading={loading}></Button></div>
                    </form>
                </>
            }
        </AuthPanel>
    )
}
