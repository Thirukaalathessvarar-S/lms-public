import {Link} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {countWord , formatLength , levelWord} from '../../utils/format.ts'
import {Breadcrumb} from '../../components/common/Breadcrumb.tsx'
import {Rating} from '../../components/common/Rating.tsx'

export function CourseHead(){
    const course = useSelector((state:RootState)=>state.public.detail);

    if(!course){
        return null;
    }
    return(
        <section id="course-head" className="pt-[32px] pb-[24px]">
            <div className="container">
                <div className="w-[62%] max-lg:w-[100%] flex flex-col gap-[14px]">
                    <Breadcrumb links={[{to:'/courses' , label:'Courses'} , {to:`/courses?category=${encodeURIComponent(course.category)}` , label:course.category}]} current={course.title}></Breadcrumb>
                    <h1>{course.title}</h1>
                    <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[8px] small-text">
                        <Rating average={course.ratingAverage} count={course.ratingCount}></Rating>
                        <span><i className="fa-solid fa-signal meta-icon"></i> {levelWord(course.level)}</span>
                        <span><i className="fa-solid fa-circle-play meta-icon"></i> {countWord(course.lessonCount , 'lesson')}</span>
                        <span><i className="fa-solid fa-clock meta-icon"></i> {formatLength(course.totalDurationSeconds)}</span>
                        <span>By <Link to={`/teachers/${course.teacher.id}`} className="link">{course.teacher.name}</Link></span>
                    </div>
                </div>
            </div>
        </section>
    )
}
