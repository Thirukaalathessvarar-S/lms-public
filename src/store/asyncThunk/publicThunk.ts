import {createAsyncThunk} from '@reduxjs/toolkit'
import {getPublicCourses , getPublicCategories , getPublicReviews , getPublicTestimonials} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {PublicCourse , PublicCourseQuery , PublicReview , HomeReview , PublicCategory , PublicTestimonial} from '../../interfaces/types.ts'

export const fetchPublicCourses = createAsyncThunk<{items:PublicCourse[]; total:number} , PublicCourseQuery , {rejectValue:string}>('public/fetchPublicCourses' , async (query , {rejectWithValue})=>{
    try{
        const data = await getPublicCourses(query);
        return {items:data.data , total:data.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the courses'));
    }
})

export const fetchCategories = createAsyncThunk<PublicCategory[] , void , {rejectValue:string}>('public/fetchCategories' , async (_ , {rejectWithValue})=>{
    try{
        const data = await getPublicCategories();
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the categories'));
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

export const fetchTestimonials = createAsyncThunk<PublicTestimonial[] , void , {rejectValue:string}>('public/fetchTestimonials' , async (_ , {rejectWithValue})=>{
    try{
        const data = await getPublicTestimonials();
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load the testimonials'));
    }
})
