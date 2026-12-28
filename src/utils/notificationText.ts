import type {Notification , NoticeText} from '../interfaces/types.ts'

// the api sends the teacher's words for a new enrolment to the student too , the student reads their own
export function studentNotice(notification:Notification , studentName:string): NoticeText{
    const joinedStart = `${studentName} joined `;
    if(notification.event!=='enrollment.created' || !notification.body.startsWith(joinedStart)){
        return {title:notification.title , body:notification.body , link:notification.link , action:'Open'};
    }
    const courseTitle = notification.body.slice(joinedStart.length).replace(/\.$/ , '');
    const courseId = notification.link.split('/').pop() ?? '';
    return {title:'You joined a course' , body:`You joined ${courseTitle}. Start with lesson 1.` , link:courseId ? `/learn/${courseId}` : notification.link , action:'Open lesson'};
}
