import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {countWord , formatLength , formatPrice , levelWord} from '../../utils/format.ts'
import {loginPath , registerPath} from '../../utils/links.ts'
import useJoinCourse from '../../hooks/UseJoinCourse.ts'
import {CourseCover} from '../common/CourseCover.tsx'
import {Button} from '../common/Button.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import {ErrorText} from '../common/ErrorText.tsx'
import {ResendButton} from '../button/ResendButton.tsx'
import type {EnrollCardProps} from '../../interfaces/types.ts'

export function EnrollCard({course} : EnrollCardProps){
    const {accessToken , user , enrollment , isIn , isJoining , joinError , handleJoin} = useJoinCourse(course);
    const lessons = useSelector((state:RootState)=>state.public.lessons);
    const videoCount = lessons.filter((lesson)=>lesson.type!=='live').length;
    const liveCount = lessons.filter((lesson)=>lesson.type==='live').length;
    const coursePath = `/courses/${course.slug}`;

    // one state , one way on
    function renderAction(){
        if(isIn){
            return <LinkButton to={`/learn/${course.id}`} label={enrollment?.status==='completed' ? 'Open the course' : 'Continue learning'} icon="fa-solid fa-circle-play"></LinkButton>
        }
        if(course.price > 0){
            return <p className="label"><i className="fa-solid fa-hourglass-half"></i> Enrolment opens soon</p>
        }
        if(!accessToken){
            return <><LinkButton to={registerPath(coursePath)} label="Join free"></LinkButton><p className="small-text">Have an account? <Link to={loginPath(coursePath)} className="link">Log in</Link></p></>
        }
        if(!user?.isEmailVerified){
            return <><p className="label">Confirm your email first, then join here.</p><div><ResendButton email={user?.email ?? ''}></ResendButton></div></>
        }
        return <Button label={enrollment ? 'Join again for free' : 'Join for free'} isLoading={isJoining} onClick={handleJoin}></Button>
    }

    return(
        <div className="fact-panel">
            <CourseCover title={course.title} category={course.category} url={course.thumbnailUrl} isPlain={true}></CourseCover>
            <p className="stat-number">{formatPrice(course.price)}</p>
            <div className="flex flex-col gap-[12px]">{renderAction()}</div>
            <ErrorText message={joinError}></ErrorText>
            <div className="flex flex-col gap-[8px] small-text">
                <p className="label">This course includes</p>
                <p><i className="fa-solid fa-circle-play fa-fw"></i> {countWord(lessons.length > 0 ? videoCount : course.lessonCount , 'video lesson')}, {formatLength(course.totalDurationSeconds)}</p>
                {liveCount > 0 && <p><i className="fa-solid fa-video fa-fw"></i> {liveCount} {liveCount===1 ? 'live class' : 'live classes'} with the teacher</p>}
                <p><i className="fa-solid fa-comments fa-fw"></i> Ask questions under every lesson</p>
                <p><i className="fa-solid fa-signal fa-fw"></i> {levelWord(course.level)} level</p>
                <p><i className="fa-solid fa-award fa-fw"></i> Certificate after the final step</p>
            </div>
        </div>
    )
}
