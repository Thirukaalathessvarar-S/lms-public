import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchHomeReviews} from '../store/asyncThunk/publicThunk.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {HeroBanner} from './home/HeroBanner.tsx'
import {BenefitBand} from './home/BenefitBand.tsx'
import {CategoryList} from './home/CategoryList.tsx'
import {PopularCourses} from './home/PopularCourses.tsx'
import {HowItWorks} from './home/HowItWorks.tsx'
import {ReviewList} from './home/ReviewList.tsx'
import {TestimonialList} from './home/TestimonialList.tsx'
import {SignupBand} from './home/SignupBand.tsx'

export function Home(){
    usePageTitle('');
    const dispatch = useDispatch<AppDispatch>();
    const {courses , homeReviews} = useSelector((state:RootState)=>state.public);

    // the best rated courses come first , so their reviews are the ones to show
    useEffect(()=>{
        const rated = courses.filter((course)=>course.ratingCount > 0).slice(0 , 3);
        if(rated.length > 0 && homeReviews.length===0){
            dispatch(fetchHomeReviews(rated));
        }
    },[courses])

    return(
        <>
            <HeroBanner></HeroBanner>
            <BenefitBand></BenefitBand>
            <CategoryList></CategoryList>
            <PopularCourses></PopularCourses>
            <HowItWorks></HowItWorks>
            <ReviewList></ReviewList>
            <TestimonialList></TestimonialList>
            <SignupBand></SignupBand>
        </>
    )
}
