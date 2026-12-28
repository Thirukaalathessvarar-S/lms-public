import {useEffect , useRef , useState} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {verifyEmail} from '../../store/asyncThunk/authThunk.ts'
import {fetchMe} from '../../store/asyncThunk/userThunk.ts'
import {takeHashToken} from '../../utils/hashToken.ts'
import {loginPath} from '../../utils/links.ts'
import usePageTitle from '../../hooks/UsePageTitle.ts'
import {AuthPanel} from '../../components/common/AuthPanel.tsx'
import {ResendButton} from '../../components/button/ResendButton.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import signupPhoto from '../../assets/images/auth-side-signup.jpg'

export function VerifyEmail(){
    usePageTitle('Confirm email');
    const dispatch = useDispatch<AppDispatch>();
    const {loading , error , message} = useSelector((state:RootState)=>state.authForm);
    const auth = useSelector((state:RootState)=>state.auth);
    const [token] = useState<string>(takeHashToken);
    const sentRef = useRef<boolean>(false);
    const isDone = message!=='' && error==='' && !loading;

    // the token works once , so it is sent once even when the effect runs twice
    useEffect(()=>{
        if(token==='' || sentRef.current){
            return;
        }
        sentRef.current = true;
        dispatch(verifyEmail(token));
    },[token])

    // the banner goes away without a new login
    useEffect(()=>{
        if(isDone && auth.accessToken){
            dispatch(fetchMe(auth.accessToken));
        }
    },[isDone])

    return(
        <AuthPanel title="One last step" text="With a confirmed email you can join any free course." image={signupPhoto} alt="Students learning together">
            {token==='' &&
                <>
                    <h1>This Link Is Not Complete</h1>
                    <p>Open the link from the email again. You can also ask for a new one.</p>
                </>
            }
            {token!=='' && !isDone && error==='' && <h1><i className="fa-solid fa-spinner fa-spin green-icon"></i> Confirming Your Email</h1>}
            {error!=='' &&
                <>
                    <h1>We Could Not Confirm Your Email</h1>
                    <ErrorText message={error}></ErrorText>
                </>
            }
            {isDone && token!=='' &&
                <>
                    <h1><i className="fa-solid fa-circle-check green-icon"></i> Email Confirmed</h1>
                    <p>Pick a course and start with the first lesson.</p>
                    <div className="flex flex-wrap gap-[12px]"><LinkButton to="/courses" label="Browse courses"></LinkButton>{!auth.accessToken && <LinkButton to="/login" label="Log in" variant="btn-quiet"></LinkButton>}</div>
                </>
            }
            {(token==='' || error!=='') && <div className="flex">{auth.user ? <ResendButton email={auth.user.email} variant="btn"></ResendButton> : <LinkButton to={loginPath('/dashboard')} label="Log in to get a new link"></LinkButton>}</div>}
        </AuthPanel>
    )
}
