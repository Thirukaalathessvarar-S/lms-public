import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchLesson} from '../../store/asyncThunk/lessonThunk.ts'
import useCountdown from '../../hooks/UseCountdown.ts'
import {formatClock , formatDateTime} from '../../utils/format.ts'
import {StatusBadge} from '../../components/common/StatusBadge.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {VideoPlayer} from '../../components/common/VideoPlayer.tsx'
import type {LessonProps} from '../../interfaces/types.ts'

const OPENS_BEFORE = 15 * 60 * 1000;     // the api sends the link from then on
const DAY = 24 * 60 * 60;

export function LiveClassCard({lesson} : LessonProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const startTime = new Date(lesson.startsAt ?? 0).getTime();
    const opensAt = new Date(startTime - OPENS_BEFORE).toISOString();
    const endsAt = new Date(startTime + (lesson.durationMinutes ?? 0) * 60 * 1000).toISOString();
    const untilOpen = useCountdown(opensAt , ()=>dispatch(fetchLesson({id:lesson.id , token})));
    const untilEnd = useCountdown(endsAt);

    // what the student can do right now
    function renderAction(){
        if(lesson.cancelledAt){
            return <p>This class does not take place. Your teacher will tell you about a new time.</p>
        }
        if(untilEnd===0){
            return <p>{lesson.recordingUrl ? 'The class is over. Watch the recording below.' : 'The class is over. A recording shows here if your teacher adds one.'}</p>
        }
        if(lesson.meetingUrl){
            return <div><LinkButton to={lesson.meetingUrl} label="Join the class" icon="fa-solid fa-video" isOutside={true}></LinkButton></div>
        }
        if(untilOpen > 0){
            return <p>The join link opens 15 minutes before the start{untilOpen < DAY && `, in ${formatClock(untilOpen)}`}.</p>
        }
        return <p>Your teacher has not added the join link yet. Load the page again in a minute.</p>
    }

    return(
        <div className="flex flex-col gap-[16px]">
            <div className="fact-panel">
                <div className="flex flex-wrap justify-between items-center gap-[12px]">
                    <div className="flex items-center gap-[14px]"><span className="icon-box"><i className="fa-solid fa-video"></i></span><div><p className="card-title">{formatDateTime(lesson.startsAt)}</p><p className="small-text">Live class, {lesson.durationMinutes} min</p></div></div>
                    <StatusBadge status={lesson.cancelledAt ? 'cancelled' : untilEnd===0 ? 'closed' : lesson.meetingUrl ? 'open' : 'scheduled'}></StatusBadge>
                </div>
                {renderAction()}
            </div>
            {lesson.recordingUrl && <VideoPlayer url={lesson.recordingUrl} title={lesson.title} startSeconds={0}></VideoPlayer>}
        </div>
    )
}
