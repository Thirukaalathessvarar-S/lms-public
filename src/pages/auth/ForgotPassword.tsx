import {useEffect , useState} from 'react'
import * as yup from 'yup'
import {Link} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {clearAuthMessage} from '../../store/slice/auth/authFormSlice.ts'
import {forgotPassword} from '../../store/asyncThunk/authThunk.ts'
import {forgotSchema} from '../../validation/authSchema.ts'
import usePageTitle from '../../hooks/UsePageTitle.ts'
import {AuthPanel} from '../../components/common/AuthPanel.tsx'
import {Input} from '../../components/common/Input.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import signinPhoto from '../../assets/images/auth-side-signin.jpg'

export function ForgotPassword(){
    usePageTitle('Forgot password');
    const dispatch = useDispatch<AppDispatch>();
    const {loading , error , message} = useSelector((state:RootState)=>state.authForm);
    const [emailError , setEmailError] = useState<string>('');

    useEffect(()=>{
        dispatch(clearAuthMessage());
    },[])

    async function handleSubmit(formElement:HTMLFormElement){
        const form = new FormData(formElement);
        try{
            const email = await forgotSchema.validate(form.get('email'));
            setEmailError('');
            dispatch(forgotPassword(email));
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setEmailError(err.message);
                return;
            }
            throw err;
        }
    }

    return(
        <AuthPanel title="It happens" text="A new password takes a minute." image={signinPhoto} alt="A student working at a desk">
            <h1>Forgot Your Password?</h1>
            {message!=='' ?
                <>
                    <div className="fact-panel fact-panel-row"><span className="icon-box"><i className="fa-solid fa-envelope"></i></span><p>If this email has an account, a link is on its way. Look in the spam folder too.</p></div>
                    <div><LinkButton to="/login" label="Back to log in" variant="btn-secondary"></LinkButton></div>
                </>
                : <form noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="flex flex-col gap-[20px]">
                    <p>Write the email of your account. We send a link to choose a new password.</p>
                    <Input label="Email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" isRequired={true} error={emailError} onChange={()=>setEmailError('')}></Input>
                    <ErrorText message={error}></ErrorText>
                    <div className="flex flex-wrap justify-between items-center gap-[16px]">
                        <Link to="/login" className="link">Back to log in</Link>
                        <Button label="Send the link" type="submit" isLoading={loading}></Button>
                    </div>
                </form>
            }
        </AuthPanel>
    )
}
