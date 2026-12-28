import {Navigate , useParams} from 'react-router'

export function CourseReviewLink(){
    const {courseId} = useParams();

    return <Navigate to={`/learn/${courseId}?panel=review`} replace={true}></Navigate>
}
