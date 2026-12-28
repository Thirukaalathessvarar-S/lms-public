import {useRef} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {saveProgress} from '../../store/asyncThunk/lessonThunk.ts'
import {VideoPlayer} from '../../components/common/VideoPlayer.tsx'
import type {LessonProps} from '../../interfaces/types.ts'

export function LessonVideo({lesson} : LessonProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const isDone = !!lesson.progress?.completedAt;
    const isWatched = !isDone && !!lesson.progress?.isVideoFinished;
    const doneRef = useRef<boolean>(isDone);

    async function handleStretch(fromSeconds:number , toSeconds:number){
        try{
            const result = await dispatch(saveProgress({lessonId:lesson.id , courseId:lesson.courseId , fromSeconds , toSeconds , token})).unwrap();
            if(result.progress.completedAt && !doneRef.current){
                doneRef.current = true;
                toast.success('lesson done');
            }
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'your progress is not saved' , {id:'progress'});
        }
    }

    if(!lesson.videoUrl){
        return <div className="cover cover-dark on-dark"><i className="fa-solid fa-hourglass-half cover-icon"></i><p className="card-title on-dark-title">The video is being prepared</p></div>
    }
    return(
        <div>
            <VideoPlayer url={lesson.videoUrl} title={lesson.title} startSeconds={lesson.progress?.lastPositionSeconds ?? 0} onStretch={handleStretch}></VideoPlayer>
            <p className="small-text mt-[8px]">{isDone && <><i className="fa-solid fa-circle-check green-icon"></i> You have finished this lesson.</>}{isWatched && <><i className="fa-solid fa-flag"></i> Video done. Pass the required quiz under Quizzes to finish this lesson.</>}{!isDone && !isWatched && 'The lesson counts when you have watched at least half of it and reached the end. Skipped parts do not count.'}</p>
        </div>
    )
}
