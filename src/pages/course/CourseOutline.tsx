import {useState} from 'react'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {countWord , formatLength} from '../../utils/format.ts'
import {Button} from '../../components/common/Button.tsx'
import {PreviewModal} from '../../components/modal/PreviewModal.tsx'

const SHORT_LIST = 8;

export function CourseOutline(){
    const lessons = useSelector((state:RootState)=>state.public.lessons);
    const [previewId , setPreviewId] = useState<string>('');
    const [isLong , setLong] = useState<boolean>(false);
    const shown = isLong ? lessons : lessons.slice(0 , SHORT_LIST);

    return(
        <div>
            <h2 className="mb-[16px]">What You Will Do</h2>
            {lessons.length===0 && <p>Lessons are being prepared.</p>}
            <div className="flex flex-col gap-[10px]">
                {shown.map((lesson)=>(
                    <div key={lesson.id} className={lesson.isFreePreview ? 'row-card' : 'row-card row-card-nowrap'}>
                        <div className="w-[62%] max-sm:w-[86%] flex items-center gap-[14px]">
                            <span className="icon-box"><i className={lesson.type==='live' ? 'fa-solid fa-video' : 'fa-solid fa-circle-play'}></i></span>
                            <div><p className="card-title">{lesson.title}</p><p className="small-text">{lesson.type==='live' ? 'Live class' : formatLength(lesson.durationSeconds)}</p></div>
                        </div>
                        {lesson.isFreePreview && lesson.type!=='live' ? <Button label="Watch preview" icon="fa-solid fa-play" variant="btn-quiet btn-small" onClick={()=>setPreviewId(lesson.id)}></Button> : <i title="Opens when you join" className="fa-solid fa-lock"></i>}
                    </div>
                ))}
            </div>
            {lessons.length > SHORT_LIST && <div className="mt-[16px]"><Button label={isLong ? 'Show fewer lessons' : `Show all ${countWord(lessons.length , 'lesson')}`} variant="btn-text" onClick={()=>setLong(!isLong)}></Button></div>}
            {previewId!=='' && <PreviewModal lessonId={previewId} onClose={()=>setPreviewId('')}></PreviewModal>}
        </div>
    )
}
