import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {openSubmissionFile} from '../../store/asyncThunk/assignmentThunk.ts'
import {formatDateTime} from '../../utils/format.ts'
import {StatusBadge} from '../../components/common/StatusBadge.tsx'
import {Badge} from '../../components/common/Badge.tsx'
import {FileRow} from '../../components/common/FileRow.tsx'
import type {StoredFile , SubmissionStateProps} from '../../interfaces/types.ts'

const stateTexts : {[status:string]:string} = {
    draft:'Your draft is saved. It counts when you hand it in.',
    submitted:'Your work is handed in. You can still change it until your teacher marks it.',
    graded:'Your teacher is checking it. You see the marks here when it comes back.',
    returned:'Your work came back from your teacher.'
};

export function SubmissionState({isClosed , canWrite} : SubmissionStateProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {submission , detail} = useSelector((state:RootState)=>state.assignment);
    const isReturned = submission?.status==='returned';
    const isPassed = (submission?.marks ?? 0) >= (detail?.passMarks ?? 0);

    async function handleOpen(file:StoredFile){
        try{
            await dispatch(openSubmissionFile({id:submission?.id ?? '' , file , token})).unwrap();
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not open the file');
        }
    }

    if(!submission){
        return isClosed ? <div className="fact-panel"><div><StatusBadge status="closed"></StatusBadge></div><p>The last date is over, so this work can not be handed in any more.</p></div> : null;
    }
    return(
        <div className="flex flex-col gap-[20px]">
            <div className="fact-panel">
                <div className="flex flex-wrap items-center gap-[8px]"><StatusBadge status={submission.status}></StatusBadge>{submission.isLate && <Badge label="Handed in late" icon="fa-solid fa-clock" variant="badge-dark"></Badge>}{isReturned && <StatusBadge status={isPassed ? 'passed' : 'failed'}></StatusBadge>}</div>
                {isReturned && <p className="stat-number">{submission.marks} of {detail?.maxMarks} marks</p>}
                <p>{isClosed && submission.status==='draft' ? 'The last date is over and this draft was not handed in.' : stateTexts[submission.status]}</p>
                {submission.submittedAt && <p className="small-text">Handed in {formatDateTime(submission.submittedAt)}</p>}
                {submission.feedback && <div><p className="label">From your teacher</p><p className="whitespace-pre-line wrap-anywhere">{submission.feedback}</p></div>}
            </div>
            {!canWrite &&
                <div className="flex flex-col gap-[12px]">
                    <h2>Your Work</h2>
                    {submission.textAnswer && <p className="whitespace-pre-line wrap-anywhere">{submission.textAnswer}</p>}
                    {submission.files.map((file)=><FileRow key={file.key} name={file.name} sizeBytes={file.sizeBytes} onOpen={()=>handleOpen(file)}></FileRow>)}
                </div>
            }
        </div>
    )
}
