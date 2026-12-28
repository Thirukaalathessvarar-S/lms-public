import {createAsyncThunk} from '@reduxjs/toolkit'
import {getCourse , getLessons , getAssignments , getExams , postEnrollment , getMyEnrollments , cancelEnrollment as cancelEnrollmentRequest} from '../../helpers/backend_helper.ts'
import {errorMessage} from '../../utils/errorMessage.ts'
import type {Enrollment , EnrollmentQuery , Course , CourseOutlook , IdListQuery , IdQuery} from '../../interfaces/types.ts'

export const fetchMyEnrollments = createAsyncThunk<{items:Enrollment[]; total:number} , EnrollmentQuery , {rejectValue:string}>('enrollment/fetchMyEnrollments' , async (query , {rejectWithValue})=>{
    try{
        const data = await getMyEnrollments(query.skip , query.limit , query.token);
        return {items:data.data , total:data.total ?? 0};
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your courses'));
    }
})

// the enrollments carry only course ids , so each course is read for its title and picture
export const fetchEnrolledCourses = createAsyncThunk<{[courseId:string]:Course | null} , IdListQuery , {rejectValue:string}>('enrollment/fetchEnrolledCourses' , async (query , {rejectWithValue})=>{
    try{
        const results = await Promise.allSettled(query.ids.map((id)=>getCourse(id , query.token)));
        const courses: {[courseId:string]:Course | null} = {};
        results.forEach((result , index)=>{
            courses[query.ids[index]] = result.status==='fulfilled' ? result.value.data : null;
        });
        return courses;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load your courses'));
    }
})

// lessons , assignments and exams of a few courses , a course that fails is left out
export const fetchCourseOutlook = createAsyncThunk<CourseOutlook[] , IdListQuery , {rejectValue:string}>('enrollment/fetchCourseOutlook' , async (query , {rejectWithValue})=>{
    try{
        const results = await Promise.allSettled(query.ids.map((id)=>Promise.all([getLessons(id , query.token) , getAssignments(id , query.token) , getExams(id , query.token)])));
        const outlooks: CourseOutlook[] = [];
        results.forEach((result , index)=>{
            if(result.status==='fulfilled'){
                const [lessons , assignments , exams] = result.value;
                outlooks.push({courseId:query.ids[index] , lessons:lessons.data , assignments:assignments.data , exams:exams.data});
            }
        });
        if(outlooks.length===0 && query.ids.length > 0){
            return rejectWithValue('could not load what comes next');
        }
        return outlooks;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not load what comes next'));
    }
})

export const enrollCourse = createAsyncThunk<Enrollment , IdQuery , {rejectValue:string}>('enrollment/enrollCourse' , async (query , {rejectWithValue})=>{
    try{
        const data = await postEnrollment(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not enroll'));
    }
})

export const cancelEnrollment = createAsyncThunk<Enrollment , IdQuery , {rejectValue:string}>('enrollment/cancelEnrollment' , async (query , {rejectWithValue})=>{
    try{
        const data = await cancelEnrollmentRequest(query.id , query.token);
        return data.data;
    }
    catch(err){
        return rejectWithValue(errorMessage(err , 'could not cancel the enrollment'));
    }
})

