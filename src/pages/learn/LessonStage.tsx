import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchLesson} from '../../store/asyncThunk/lessonThunk.ts'
import {closeLesson} from '../../store/slice/lesson/lessonSlice.ts'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LessonVideo} from './LessonVideo.tsx'
import {LiveClassCard} from './LiveClassCard.tsx'
import {LessonTabs} from './LessonTabs.tsx'
import type {LessonOutlineProps} from '../../interfaces/types.ts'

export function LessonStage({lessonId , onPick} : LessonOutlineProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , detail , error} = useSelector((state:RootState)=>state.lesson);
    const index = items.findIndex((item)=>item.id===lessonId);
    const row = items[index];
    const isLocked = row?.isLocked ?? false;
    const blocker = items.slice(0 , Math.max(index , 0)).reverse().find((item)=>item.type==='video' && !item.isCompleted);
    const before = items[index - 1];
    const after = items[index + 1];

    // a lesson that was locked loads by itself when the one before it is done
    useEffect(()=>{
        dispatch(closeLesson());
        if(isLocked){
            return;
        }
        const request = dispatch(fetchLesson({id:lessonId , token}));
        return ()=>{
            request.abort();
        };
    },[lessonId , isLocked , token])

    if(isLocked){
        return <EmptyState icon="fa-solid fa-lock" title={row.title} text={blocker ? `Finish "${blocker.title}" first. Then this lesson opens by itself.` : 'This lesson is still locked.'}>{blocker && <Button label="Go to that lesson" onClick={()=>onPick(blocker.id)}></Button>}</EmptyState>
    }
    if(error!=='' && detail?.id!==lessonId){
        return <ErrorState message={error} onRetry={()=>dispatch(fetchLesson({id:lessonId , token}))}></ErrorState>
    }
    if(detail?.id!==lessonId){
        return <div className="flex flex-col gap-[20px]"><Loader kind="panel"></Loader><Loader kind="rows" count={2}></Loader></div>
    }
    return(
        <div className="flex flex-col gap-[20px]">
            {detail.type==='live' ? <LiveClassCard lesson={detail}></LiveClassCard> : <LessonVideo lesson={detail}></LessonVideo>}
            <h1>{detail.title}</h1>
            <div className="flex flex-wrap justify-between gap-[12px]">
                {before ? <Button label="Previous" icon="fa-solid fa-arrow-left" title={before.title} variant="btn-quiet btn-small" onClick={()=>onPick(before.id)}></Button> : <span></span>}
                {after && <Button label={after.isLocked ? 'Next lesson is locked' : 'Next lesson'} icon={after.isLocked ? 'fa-solid fa-lock' : 'fa-solid fa-arrow-right'} title={after.title} variant="btn btn-small" isDisabled={after.isLocked} onClick={()=>onPick(after.id)}></Button>}
            </div>
            <LessonTabs lesson={detail}></LessonTabs>
        </div>
    )
}
