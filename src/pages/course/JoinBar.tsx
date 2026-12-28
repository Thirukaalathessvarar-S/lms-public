import {formatPrice} from '../../utils/format.ts'
import {registerPath} from '../../utils/links.ts'
import useJoinCourse from '../../hooks/UseJoinCourse.ts'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import type {EnrollCardProps} from '../../interfaces/types.ts'

// phones only : the price and the main button stay at the bottom while the student reads the course
export function JoinBar({course} : EnrollCardProps){
    const {accessToken , user , enrollment , isIn , isJoining , joinError , handleJoin} = useJoinCourse(course);
    const isUnverified = accessToken && !user?.isEmailVerified && !isIn;

    if((course.price > 0 && !isIn) || isUnverified){
        return null;
    }
    return(
        <div className="container join-bar">
            <div className="flex flex-col"><p className="card-title">{formatPrice(course.price)}</p><ErrorText message={joinError}></ErrorText></div>
            {isIn ?
                <LinkButton to={`/learn/${course.id}`} label={enrollment?.status==='completed' ? 'Open the course' : 'Continue'} variant="btn btn-small"></LinkButton>
                : accessToken ?
                    <Button label="Join for free" variant="btn btn-small" isLoading={isJoining} onClick={handleJoin}></Button>
                    : <LinkButton to={registerPath(`/courses/${course.slug}`)} label="Join free" variant="btn btn-small"></LinkButton>
            }
        </div>
    )
}
