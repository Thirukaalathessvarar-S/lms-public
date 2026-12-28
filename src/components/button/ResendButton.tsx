import {useState} from 'react'
import toast from 'react-hot-toast'
import {useDispatch} from 'react-redux'
import type {AppDispatch} from '../../store/store.ts'
import {resendVerification} from '../../store/asyncThunk/authThunk.ts'
import {Button} from '../common/Button.tsx'
import type {ResendButtonProps} from '../../interfaces/types.ts'

export function ResendButton({email , variant = 'btn-quiet'} : ResendButtonProps){
    const dispatch = useDispatch<AppDispatch>();
    const [isSending , setSending] = useState<boolean>(false);

    async function handleResend(){
        setSending(true);
        try{
            await dispatch(resendVerification(email)).unwrap();
            toast.success('email sent, open the link inside');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not send the email');
        }
        setSending(false);
    }

    return <Button label="Resend email" variant={variant} isLoading={isSending} onClick={handleResend}></Button>
}
