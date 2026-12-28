import {createAsyncThunk} from '@reduxjs/toolkit'
import {getPublicCourses , getPublicCategories , getPublicCourse , getPublicLessons , getPublicReviews , getPublicTeacher , getLessonPreview} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {PublicCourse , PublicCourseQuery , PublicLesson , PublicReview , PublicReviewQuery , HomeReview , PublicTeacher , LessonPreview} from '../../interfaces/types.ts'

export const fetchPublicCourses = createAsyncThunk<{items:PublicCourse[]; total:number} , PublicCourseQuery , {rejectValue:string}>('public/fetchPublicCourses' , async (query , {rejectWithValue})=>{
    try{
        const data = await getPublicCourses(query);
        return {items:data.data , total:data.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the courses'));
    }
})

// a search with no match still shows the best rated courses to try
export const fetchSuggestedCourses = createAsyncThunk<PublicCourse[] , void , {rejectValue:string}>('public/fetchSuggestedCourses' , async (_ , {rejectWithValue})=>{
    try{
        const data = await getPublicCourses({sort:'rating' , limit:4});
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the courses'));
    }
})

export const fetchCategories = createAsyncThunk<string[] , void , {rejectValue:string}>('public/fetchCategories' , async (_ , {rejectWithValue})=>{
    try{
        const data = await getPublicCategories();
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the categories'));
    }
})

// the page needs the course , its outline and its first reviews together
export const fetchPublicCourse = createAsyncThunk<{course:PublicCourse; lessons:PublicLesson[]; reviews:PublicReview[]; reviewTotal:number} , string , {rejectValue:string}>('public/fetchPublicCourse' , async (slug , {rejectWithValue})=>{
    try{
        const [course , lessons , reviews] = await Promise.all([getPublicCourse(slug) , getPublicLessons(slug) , getPublicReviews(slug , 0 , 5)]);
        return {course:course.data , lessons:lessons.data , reviews:reviews.data , reviewTotal:reviews.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the course'));
    }
})

export const fetchPublicReviews = createAsyncThunk<PublicReview[] , PublicReviewQuery , {rejectValue:string}>('public/fetchPublicReviews' , async (query , {rejectWithValue})=>{
    try{
        const data = await getPublicReviews(query.slug , query.skip , 5);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load more reviews'));
    }
})

// two real reviews from each of the best rated courses , for the home page
export const fetchHomeReviews = createAsyncThunk<HomeReview[] , PublicCourse[] , {rejectValue:string}>('public/fetchHomeReviews' , async (courses , {rejectWithValue})=>{
    try{
        const lists = await Promise.all(courses.map((course)=>getPublicReviews(course.slug , 0 , 2)));
        return lists.flatMap((list , index)=>list.data.map((review:PublicReview)=>({...review , courseTitle:courses[index].title , courseSlug:courses[index].slug})));
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the reviews'));
    }
})

export const fetchTeacher = createAsyncThunk<PublicTeacher , string , {rejectValue:string}>('public/fetchTeacher' , async (teacherId , {rejectWithValue})=>{
    try{
        const data = await getPublicTeacher(teacherId);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the teacher'));
    }
})

export const fetchPreview = createAsyncThunk<LessonPreview , string , {rejectValue:string}>('public/fetchPreview' , async (lessonId , {rejectWithValue})=>{
    try{
        const data = await getLessonPreview(lessonId);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the preview'));
    }
})

