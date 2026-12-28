import {Link , useSearchParams} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {countWord} from '../../utils/format.ts'
import {ProgressBar} from '../../components/common/ProgressBar.tsx'
import {Button} from '../../components/common/Button.tsx'
import {CertificateDownload} from '../../components/button/CertificateDownload.tsx'
import {LessonOutline} from './LessonOutline.tsx'
import type {LessonOutlineProps} from '../../interfaces/types.ts'

const panels = [
    {id:'work' , label:'Course work' , icon:'fa-solid fa-file-pen'},
    {id:'batch' , label:'My batch' , icon:'fa-solid fa-users'},
    {id:'review' , label:'Review' , icon:'fa-solid fa-star'}
];

export function LearnSide({lessonId , onPick} : LessonOutlineProps){
    const [searchParams , setSearchParams] = useSearchParams();
    const course = useSelector((state:RootState)=>state.course.detail);
    const lessons = useSelector((state:RootState)=>state.lesson.items);
    const enrollment = useSelector((state:RootState)=>state.enrollment.items.find((item)=>item.courseId===course?.id));
    const certificate = useSelector((state:RootState)=>state.certificate.items.find((item)=>item.courseId===course?.id && !item.revokedAt));
    const counted = lessons.filter((lesson)=>!lesson.cancelledAt);
    const panel = searchParams.get('panel') ?? '';

    return(
        <aside className="w-[31%] max-lg:w-[100%] flex flex-col gap-[20px]">
            <div className="flex flex-col gap-[8px]">
                <Link to={`/courses/${course?.slug}`} className="card-title hover:underline underline-offset-4">{course?.title}</Link>
                <ProgressBar percent={enrollment?.progressPercent ?? 0}></ProgressBar>
                <p className="small-text">{counted.filter((lesson)=>lesson.isCompleted).length} of {countWord(counted.length , 'lesson')} done</p>
            </div>
            {certificate &&
                <div className="fact-panel">
                    <div className="flex items-center gap-[14px]"><span className="icon-box"><i className="fa-solid fa-award"></i></span><p className="card-title">Course finished. Your certificate is ready.</p></div>
                    <div><CertificateDownload certificate={certificate}></CertificateDownload></div>
                </div>
            }
            <div className="flex flex-wrap gap-[8px]">
                {panels.map((item)=><Button key={item.id} label={item.label} icon={item.icon} variant={item.id===panel ? 'chip-active' : 'chip'} onClick={()=>setSearchParams({panel:item.id})}></Button>)}
            </div>
            <LessonOutline lessonId={lessonId} onPick={onPick}></LessonOutline>
        </aside>
    )
}
