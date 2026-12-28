import type {Enrollment} from '../interfaces/types.ts'

const SHOWN = 4;

// the active enrollments , the one opened last comes first
export function activeEnrollments(items:Enrollment[]){
    const lastTime = (item:Enrollment)=>new Date(item.lastAccessedAt ?? item.enrolledAt).getTime();

    return items.filter((item)=>item.status==='active').sort((first , second)=>lastTime(second) - lastTime(first)).slice(0 , SHOWN);
}

export function activeCourseIds(items:Enrollment[]){
    return activeEnrollments(items).map((item)=>item.courseId);
}
