import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {ResendButton} from '../button/ResendButton.tsx'

export function VerifyBanner(){
    const user = useSelector((state:RootState)=>state.auth.user);

    if(!user || user.isEmailVerified){
        return null;
    }
    return(
        <div className="sage">
            <div className="container flex flex-wrap justify-between items-center gap-x-[12px] py-[8px]">
                <p className="label wrap-anywhere"><i className="fa-solid fa-envelope"></i> Confirm your email to join courses. The link went to {user.email}.</p>
                <ResendButton email={user.email} variant="btn-text"></ResendButton>
            </div>
        </div>
    )
}
