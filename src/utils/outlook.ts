import type {ComingItem , Course , CourseOutlook , Lesson} from '../interfaces/types.ts'

// the next thing to watch , live classes have their own list
export function findNextLesson(lessons:Lesson[]){
    return lessons.find((lesson)=>lesson.type==='video' && !lesson.isCompleted && !lesson.isLocked);
}

// live classes , due work and open exams of a few courses , the nearest date first
export function findComing(outlooks:CourseOutlook[] , courses:{[courseId:string]:Course | null}){
    const now = Date.now();
    const items: ComingItem[] = [];
    for(const outlook of outlooks){
        const courseTitle = courses[outlook.courseId]?.title ?? '';
        for(const lesson of outlook.lessons){
            const endsAt = new Date(lesson.startsAt ?? 0).getTime() + (lesson.durationMinutes ?? 0) * 60 * 1000;
            if(lesson.type==='live' && lesson.startsAt && !lesson.cancelledAt && endsAt > now){
                items.push({id:lesson.id , icon:'fa-solid fa-video' , title:lesson.title , courseTitle , at:lesson.startsAt , word:'Starts' , to:`/learn/${outlook.courseId}?lesson=${lesson.id}`});
            }
        }
        for(const assignment of outlook.assignments){
            if(new Date(assignment.dueAt).getTime() > now){
                items.push({id:assignment.id , icon:'fa-solid fa-file-pen' , title:assignment.title , courseTitle , at:assignment.dueAt , word:'Due' , to:`/assignments/${assignment.id}`});
            }
        }
        for(const exam of outlook.exams){
            if(exam.closesAt && new Date(exam.closesAt).getTime() > now){
                const isOpen = !exam.opensAt || new Date(exam.opensAt).getTime() <= now;
                items.push({id:exam.id , icon:'fa-solid fa-stopwatch' , title:exam.title , courseTitle , at:isOpen ? exam.closesAt : exam.opensAt ?? exam.closesAt , word:isOpen ? 'Closes' : 'Opens' , to:`/exams/${exam.id}?courseId=${outlook.courseId}`});
            }
        }
    }
    return items.sort((first , second)=>new Date(first.at).getTime() - new Date(second.at).getTime());
}
