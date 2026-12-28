import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {EnrollCard} from '../../components/card/EnrollCard.tsx'
import {CourseOutline} from './CourseOutline.tsx'
import {TeacherCard} from './TeacherCard.tsx'
import {CourseReviews} from './CourseReviews.tsx'
import {JoinBar} from './JoinBar.tsx'

export function CourseBody(){
    const course = useSelector((state:RootState)=>state.public.detail);

    if(!course){
        return null;
    }
    return(
        <section id="course-body" className="pb-[72px]">
            <div className="container flex max-lg:flex-col-reverse justify-between items-start gap-y-[32px]">
                <div className="w-[62%] max-lg:w-[100%] flex flex-col gap-[48px]">
                    <div>
                        <h2 className="mb-[16px]">About This Course</h2>
                        <p className="whitespace-pre-line wrap-anywhere body-text">{course.description}</p>
                    </div>
                    <CourseOutline></CourseOutline>
                    <TeacherCard></TeacherCard>
                    <CourseReviews></CourseReviews>
                </div>
                <div className="w-[34%] max-lg:w-[100%] sticky top-[96px] max-lg:static"><EnrollCard course={course}></EnrollCard></div>
            </div>
            <JoinBar course={course}></JoinBar>
        </section>
    )
}
