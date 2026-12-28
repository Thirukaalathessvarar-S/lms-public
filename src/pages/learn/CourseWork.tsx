import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchAssignments} from '../../store/asyncThunk/assignmentThunk.ts'
import {fetchExams} from '../../store/asyncThunk/examThunk.ts'
import {examState} from '../../utils/examState.ts'
import {countWord , formatDateTime , formatLength} from '../../utils/format.ts'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {EmptyState} from '../../components/common/EmptyState.tsx'
import {Badge} from '../../components/common/Badge.tsx'
import {StatusBadge} from '../../components/common/StatusBadge.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {CoursePanelProps} from '../../interfaces/types.ts'

export function CourseWork({courseId} : CoursePanelProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const assignment = useSelector((state:RootState)=>state.assignment);
    const exam = useSelector((state:RootState)=>state.exam);
    const isLoading = assignment.loading || exam.loading;
    const error = assignment.error || exam.error;

    useEffect(()=>{
        const requests = [dispatch(fetchAssignments({id:courseId , token})) , dispatch(fetchExams({id:courseId , token}))];
        return ()=>{
            requests.forEach((request)=>request.abort());
        };
    },[courseId , token])

    function handleRetry(){
        dispatch(fetchAssignments({id:courseId , token}));
        dispatch(fetchExams({id:courseId , token}));
    }

    return(
        <div className="flex flex-col gap-[28px]">
            <h1>Course Work</h1>
            {isLoading && <Loader kind="rows" count={3}></Loader>}
            {!isLoading && error!=='' && <ErrorState message={error} onRetry={handleRetry}></ErrorState>}
            {!isLoading && error==='' && assignment.items.length===0 && exam.items.length===0 && <EmptyState icon="fa-solid fa-file-pen" title="No Course Work Yet" text="Assignments and exams of this course show up here."></EmptyState>}
            {!isLoading && assignment.items.length > 0 &&
                <div className="flex flex-col gap-[10px]">
                    <h2>Assignments</h2>
                    {assignment.items.map((item)=>(
                        <div key={item.id} className="row-card">
                            <div className="w-[70%] max-sm:w-[100%]"><p className="card-title wrap-anywhere">{item.title} {item.isRequired && <Badge label="Required" icon="fa-solid fa-flag" variant="badge-mustard"></Badge>}</p><p className="small-text">Due {formatDateTime(item.dueAt)}, {item.maxMarks} marks</p></div>
                            <LinkButton to={`/assignments/${item.id}`} label="Open" variant="btn btn-small"></LinkButton>
                        </div>
                    ))}
                </div>
            }
            {!isLoading && exam.items.length > 0 &&
                <div className="flex flex-col gap-[10px]">
                    <h2>Exams</h2>
                    {exam.items.map((item)=>(
                        <div key={item.id} className="row-card">
                            <div className="w-[70%] max-sm:w-[100%]"><p className="card-title wrap-anywhere">{item.title} <StatusBadge status={examState(item)}></StatusBadge></p><p className="small-text">{countWord(item.questionCount , 'question')}, {formatLength(item.timeLimitSeconds)}, {item.passPercent}% to pass{item.opensAt && `, opens ${formatDateTime(item.opensAt)}`}{item.closesAt && `, closes ${formatDateTime(item.closesAt)}`}</p></div>
                            <LinkButton to={`/exams/${item.id}?courseId=${courseId}`} label="Open" variant="btn btn-small"></LinkButton>
                        </div>
                    ))}
                </div>
            }
        </div>
    )
}
