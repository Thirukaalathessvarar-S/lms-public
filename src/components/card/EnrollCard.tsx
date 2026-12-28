import {useState} from 'react'
import toast from 'react-hot-toast'
import {useNavigate} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {enrollCourse} from '../../store/asyncThunk/enrollmentThunk.ts'
import {countWord , formatLength , formatPrice , levelWord} from '../../utils/format.ts'
import {loginPath} from '../../utils/links.ts'
import {CourseCover} from '../common/CourseCover.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import {ErrorText} from '../common/ErrorText.tsx'
import {ResendButton} from '../button/ResendButton.tsx'
import type {EnrollCardProps} from '../../interfaces/types.ts'

export function EnrollCard({course} : EnrollCardProps){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const {accessToken , user} = useSelector((state:RootState)=>state.auth);
    const {items , savingId} = useSelector((state:RootState)=>state.enrollment);
    const [joinError , setJoinError] = useState<string>('');
    const enrollment = items.find((item)=>item.courseId===course.id);
    const isIn = enrollment?.status==='active' || enrollment?.status==='completed';

    async function handleJoin(){
        setJoinError('');
        try{
            await dispatch(enrollCourse({id:course.id , token:accessToken ?? ''})).unwrap();
            toast.success('you are in, start with the first lesson');
            navigate(`/learn/${course.id}`);
        }
        catch(err){
            setJoinError(typeof err==='string' ? err : 'could not join the course');
        }
    }

    // one state , one way on
    function renderAction(){
        if(isIn){
            return <LinkButton to={`/learn/${course.id}`} label={enrollment.status==='completed' ? 'Open the course' : 'Continue learning'} icon="fa-solid fa-circle-play"></LinkButton>
        }
        if(course.price > 0){
            return <p className="label"><i className="fa-solid fa-hourglass-half"></i> Enrolment opens soon</p>
        }
        if(!accessToken){
            return <LinkButton to={loginPath(`/courses/${course.slug}`)} label="Log in to join"></LinkButton>
        }
        if(!user?.isEmailVerified){
            return <><p className="label">Confirm your email first, then join here.</p><div><ResendButton email={user?.email ?? ''}></ResendButton></div></>
        }
        return <Button label={enrollment ? 'Join again for free' : 'Join for free'} isLoading={savingId===course.id} onClick={handleJoin}></Button>
    }

    return(
        <div className="fact-panel">
            <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
            <p className="stat-number">{formatPrice(course.price)}</p>
            <div className="flex flex-col gap-[12px]">{renderAction()}</div>
            <ErrorText message={joinError}></ErrorText>
            <div className="flex flex-col gap-[8px] small-text">
                <p><i className="fa-solid fa-circle-play fa-fw"></i> {countWord(course.lessonCount , 'lesson')}, {formatLength(course.totalDurationSeconds)}</p>
                <p><i className="fa-solid fa-signal fa-fw"></i> {levelWord(course.level)} level</p>
                <p><i className="fa-solid fa-award fa-fw"></i> Certificate after the final step</p>
            </div>
        </div>
    )
}
