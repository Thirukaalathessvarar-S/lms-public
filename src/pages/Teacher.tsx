import {useEffect} from 'react'
import {useParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchTeacher} from '../store/asyncThunk/publicThunk.ts'
import {countWord} from '../utils/format.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {Avatar} from '../components/common/Avatar.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {CourseCard} from '../components/card/CourseCard.tsx'

export function Teacher(){
    const {teacherId} = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const {teacher , error} = useSelector((state:RootState)=>state.public);
    usePageTitle(teacher?.name ?? 'Teacher');

    useEffect(()=>{
        const request = dispatch(fetchTeacher(teacherId ?? ''));
        return ()=>{
            request.abort();
        };
    },[teacherId])

    return(
        <section id="teacher" className="page">
            <div className="container flex flex-col gap-[40px]">
                {error!=='' && <ErrorState message={error==='Teacher not found' ? 'This teacher has no live course' : error} onRetry={error==='Teacher not found' ? undefined : ()=>dispatch(fetchTeacher(teacherId ?? ''))}><LinkButton to="/courses" label="Browse courses"></LinkButton></ErrorState>}
                {!teacher && error==='' && <><Loader kind="rows" count={1}></Loader><Loader kind="cards"></Loader></>}
                {teacher &&
                    <>
                        <div className="flex flex-wrap items-center gap-[20px]">
                            <Avatar name={teacher.name} url={teacher.avatarUrl} isLarge={true}></Avatar>
                            <div><h1>{teacher.name}</h1><p>Teaches {countWord(teacher.courses.length , 'course')} here</p></div>
                        </div>
                        <div className="card-row">{teacher.courses.map((course)=><CourseCard key={course.id} course={course}></CourseCard>)}</div>
                    </>
                }
            </div>
        </section>
    )
}
