import {useEffect , useState} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchPublicCourses} from '../../store/asyncThunk/publicThunk.ts'
import {SectionHead} from '../../components/common/SectionHead.tsx'
import {Tabs} from '../../components/common/Tabs.tsx'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {CourseCard} from '../../components/card/CourseCard.tsx'

export function PopularCourses(){
    const dispatch = useDispatch<AppDispatch>();
    const {courses , categories , loading , error} = useSelector((state:RootState)=>state.public);
    const [category , setCategory] = useState<string>('');
    const query = {sort:'rating' , limit:8 , category:category || undefined};
    const tabs = [{id:'' , label:'All'} , ...categories.slice(0 , 6).map((item)=>({id:item , label:item}))];

    useEffect(()=>{
        const request = dispatch(fetchPublicCourses(query));
        return ()=>{
            request.abort();
        };
    },[category])

    return(
        <section id="popular" className="section">
            <div className="container">
                <SectionHead title="Popular Courses" text="Sorted by what students say about them."><LinkButton to="/courses" label="See all courses" icon="fa-solid fa-arrow-right" variant="btn-quiet"></LinkButton></SectionHead>
                {categories.length > 1 && <div className="mb-[28px]"><Tabs items={tabs} activeId={category} onPick={setCategory}></Tabs></div>}
                {loading && <Loader kind="cards" count={4}></Loader>}
                {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchPublicCourses(query))}></ErrorState>}
                {!loading && error==='' && courses.length===0 && <EmptyState icon="fa-solid fa-seedling" title="New Courses Are on the Way" text="Create an account now, so you are ready when the first one opens."><LinkButton to="/register" label="Sign up"></LinkButton></EmptyState>}
                {!loading && error==='' && courses.length > 0 && <div className="card-row course-swipe">{courses.map((course)=><CourseCard key={course.id} course={course} aos="fade-up"></CourseCard>)}</div>}
            </div>
        </section>
    )
}
