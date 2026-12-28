import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {activeEnrollments} from '../../utils/activeCourses.ts'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import welcomePhoto from '../../assets/images/student-welcome-banner.jpg'

export function WelcomeBanner(){
    const user = useSelector((state:RootState)=>state.auth.user);
    const {items , courses} = useSelector((state:RootState)=>state.enrollment);
    const last = activeEnrollments(items)[0];
    const lastTitle = last && courses[last.courseId]?.title;

    return(
        <section id="welcome" className="dark-band on-dark rounded-[20px] overflow-hidden flex max-md:flex-col justify-between">
            <div className="w-[60%] max-md:w-[100%] flex flex-col items-start justify-center gap-[14px] py-[32px] px-[32px] max-sm:px-[20px]">
                <h1 className="on-dark-title">Welcome, {user?.firstName}</h1>
                <p className="max-sm:hidden">{last ? `Go on with ${lastTitle ?? 'your last course'}.` : 'Find a course and start with the first lesson.'}</p>
                {last ? <LinkButton to={`/learn/${last.courseId}`} label="Continue" icon="fa-solid fa-circle-play" variant="btn-cream"></LinkButton> : <LinkButton to="/courses" label="Explore courses" variant="btn-cream"></LinkButton>}
            </div>
            <img src={welcomePhoto} alt="Students learning together" className="w-[36%] max-md:w-[100%] max-sm:hidden object-cover aspect-video"></img>
        </section>
    )
}
