import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {formatDateTime , formatLength} from '../../utils/format.ts'
import {Button} from '../../components/common/Button.tsx'
import type {Lesson , LessonOutlineProps} from '../../interfaces/types.ts'

export function LessonOutline({lessonId , onPick} : LessonOutlineProps){
    const lessons = useSelector((state:RootState)=>state.lesson.items);

    // each row says its state in an icon and in words
    function rowState(lesson:Lesson){
        if(lesson.cancelledAt){
            return {icon:'fa-solid fa-ban' , text:'Class cancelled'};
        }
        if(lesson.isCompleted){
            return {icon:'fa-solid fa-circle-check' , text:'Done'};
        }
        if(lesson.type==='live'){
            return {icon:'fa-solid fa-video' , text:`Live, ${formatDateTime(lesson.startsAt)}`};
        }
        if(lesson.isLocked){
            return {icon:'fa-solid fa-lock' , text:'Locked'};
        }
        return {icon:'fa-regular fa-circle-play' , text:formatLength(lesson.durationSeconds)};
    }

    return(
        <div className="flex flex-col gap-[6px]">
            <h3 className="mb-[6px]">Lessons</h3>
            {lessons.map((lesson , index)=>{
                const row = rowState(lesson);
                return(
                    <Button key={lesson.id} label="" title={lesson.title} variant={lesson.id===lessonId ? 'lesson-row lesson-row-active' : 'lesson-row'} onClick={()=>onPick(lesson.id)}>
                        <i className={`${row.icon} fa-fw mt-[3px]`}></i>
                        <span className="flex-1"><span className="block label">{index + 1}. {lesson.title}</span><span className="block small-text">{row.text}</span></span>
                    </Button>
                )
            })}
        </div>
    )
}
