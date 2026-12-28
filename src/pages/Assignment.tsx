import {useEffect} from 'react'
import {useParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchAssignment} from '../store/asyncThunk/assignmentThunk.ts'
import {isPast} from '../utils/format.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {FocusHead} from '../components/navigation/FocusHead.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import {AssignmentHead} from './assignment/AssignmentHead.tsx'
import {SubmissionState} from './assignment/SubmissionState.tsx'
import {AnswerForm} from './assignment/AnswerForm.tsx'

export function Assignment(){
    const {assignmentId = ''} = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {detail , submission , error} = useSelector((state:RootState)=>state.assignment);
    const isReady = detail?.id===assignmentId;
    const isClosed = isReady && isPast(detail.cutOffAt);
    const canWrite = isReady && !isClosed && (!submission || submission.status==='draft' || submission.status==='submitted');
    usePageTitle(isReady ? detail.title : 'Assignment');

    useEffect(()=>{
        const request = dispatch(fetchAssignment({id:assignmentId , token , isStudent:true}));
        return ()=>{
            request.abort();
        };
    },[assignmentId , token])

    return(
        <>
            <FocusHead title={isReady ? detail.title : 'Assignment'} exitTo={isReady ? `/learn/${detail.courseId}?panel=work` : '/my-courses'} exitLabel={isReady ? 'Back to the course' : 'My courses'}></FocusHead>
            <main className="container page">
                {!isReady && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchAssignment({id:assignmentId , token , isStudent:true}))}><LinkButton to="/my-courses" label="My courses" variant="btn-quiet"></LinkButton></ErrorState>}
                {!isReady && error==='' && <Loader kind="page"></Loader>}
                {isReady &&
                    <div className="flex max-lg:flex-col justify-between items-start gap-y-[28px]">
                        <div className="w-[64%] max-lg:w-[100%] flex flex-col gap-[28px]">
                            <div><h1>{detail.title}</h1><p className="mt-[12px] whitespace-pre-line wrap-anywhere body-text">{detail.instructions}</p></div>
                            <SubmissionState isClosed={isClosed} canWrite={canWrite}></SubmissionState>
                            {canWrite && <AnswerForm assignment={detail} submission={submission}></AnswerForm>}
                        </div>
                        <AssignmentHead assignment={detail}></AssignmentHead>
                    </div>
                }
            </main>
        </>
    )
}
