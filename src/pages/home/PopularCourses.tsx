import {appLink} from '../../utils/links.ts'
import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchPublicCourses} from '../../store/asyncThunk/publicThunk.ts'
import {SectionHead} from '../../components/common/SectionHead.tsx'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ShowcaseCard} from '../../components/card/ShowcaseCard.tsx'

export function PopularCourses(){
    const dispatch = useDispatch<AppDispatch>();
    const {courses , loading , error} = useSelector((state:RootState)=>state.public);
    const query = {sort:'rating' , limit:8};

    useEffect(()=>{
        const request = dispatch(fetchPublicCourses(query));
        return ()=>{
            request.abort();
        };
    },[])

    return(
        <section id="popular" className="section">
            <div className="container">
                <SectionHead eyebrow="Top rated" title="Popular Courses" text="Sorted by what students say about them."></SectionHead>
                {loading && <Loader kind="cards" count={4}></Loader>}
                {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchPublicCourses(query))}></ErrorState>}
                {!loading && error==='' && courses.length===0 && <EmptyState icon="fa-solid fa-seedling" title="New Courses Are on the Way" text="Create an account now, so you are ready when the first one opens."><LinkButton to={appLink('/register')} label="Sign up" isOutside={true}></LinkButton></EmptyState>}
                {!loading && error==='' && courses.length > 0 && <div className="showcase-row course-swipe">{courses.map((course)=><ShowcaseCard key={course.id} course={course} aos="fade-up"></ShowcaseCard>)}</div>}
                {!loading && error==='' && courses.length > 0 && <div className="flex justify-center mt-[32px]"><LinkButton to={appLink('/courses')} label="See all courses" isOutside={true}></LinkButton></div>}
            </div>
        </section>
    )
}
