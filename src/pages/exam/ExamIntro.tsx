import {useEffect , useState} from 'react'
import {Link} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchExamChecklist , startExam} from '../../store/asyncThunk/examThunk.ts'
import {examState} from '../../utils/examState.ts'
import {isPast , formatDateTime , formatLength , readableDates} from '../../utils/format.ts'
import {AttemptList} from '../../components/card/AttemptList.tsx'
import {ConfirmModal} from '../../components/modal/ConfirmModal.tsx'
import {StatBlock} from '../../components/common/StatBlock.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {ExamIntroProps} from '../../interfaces/types.ts'

export function ExamIntro({exam , courseId , exitTo , onOpen} : ExamIntroProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {attempts , saving , checklist} = useSelector((state:RootState)=>state.exam);
    const isLocked = examState(exam)==='not_open' && attempts.length===0;
    const openItems = checklist?.courseId===courseId ? checklist.items : [];

    // a locked exam lists what is still open , each with a link to it
    useEffect(()=>{
        if(!isLocked || courseId===''){
            return;
        }
        const request = dispatch(fetchExamChecklist({id:courseId , token}));
        return ()=>{
            request.abort();
        };
    },[isLocked , courseId , token])
    const [isAsking , setAsking] = useState<boolean>(false);
    const [startError , setStartError] = useState<string>('');
    const running = attempts.find((attempt)=>attempt.status==='in_progress' && !isPast(attempt.deadlineAt));

    const reasons : {[state:string]:string} = {
        closed:`This exam closed on ${formatDateTime(exam.closesAt ?? null)}.`,
        scheduled:`This exam opens on ${formatDateTime(exam.opensAt ?? null)}.`,
        not_open:exam.mode==='batch' && !exam.opensAt ? 'It opens when you have finished all lessons and required work, and your batch has a time for it.' : 'Finish all lessons, live classes too, and pass the required work first. Work you handed in counts once your teacher has marked it.'
    };

    // is there anything to start , and if not , why
    function closedReason(){
        if(attempts.some((attempt)=>attempt.isPassed)){
            return 'You have passed this exam.';
        }
        if(attempts.length > 0 && !attempts[0].publishedAt){
            return 'Your last try is being checked. You see the result here when it is out.';
        }
        return reasons[examState(exam)] ?? '';
    }

    async function handleStart(){
        setStartError('');
        try{
            await dispatch(startExam({id:exam.id , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            setStartError(readableDates(typeof err==='string' ? err : 'could not start the exam'));
        }
    }

    const reason = running ? '' : closedReason();

    return(
        <div className="w-[78%] max-lg:w-[100%] mx-auto flex flex-col gap-[28px]">
            <div><h1>{exam.title}</h1><p className="mt-[8px] whitespace-pre-line wrap-anywhere body-text">{exam.instructions}</p></div>
            <div className="flex flex-wrap justify-between gap-y-[12px]">
                <div className="w-[49%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-circle-question" value={exam.questionCount} label="questions"></StatBlock></div>
                <div className="w-[49%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-clock" value={formatLength(exam.timeLimitSeconds)} label="time"></StatBlock></div>
                <div className="w-[49%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-bullseye" value={`${exam.passPercent}%`} label="to pass"></StatBlock></div>
                <div className="w-[49%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-repeat" value={`${attempts.length} of ${Math.max(exam.maxAttempts , attempts.length)}`} label="tries used"></StatBlock></div>
            </div>
            {exam.closesAt && reason==='' && <p className="label"><i className="fa-solid fa-calendar"></i> Open until {formatDateTime(exam.closesAt)}</p>}
            {reason!=='' ?
                <div className="fact-panel">
                    <p className="card-title">{reason}</p>
                    {isLocked && openItems.length > 0 &&
                        <div className="flex flex-col gap-[8px]">
                            <p className="label">Still open</p>
                            {openItems.map((item)=>(
                                <Link key={item.id} to={item.to} className="flex items-start gap-[10px] group">
                                    <i className="fa-regular fa-square mt-[4px]"></i>
                                    <span><span className="block font-bold group-hover:underline underline-offset-4">{item.title}</span><span className="block small-text">{item.note}</span></span>
                                </Link>
                            ))}
                        </div>
                    }
                    <div><LinkButton to={exitTo} label="Back to the course" variant="btn-quiet"></LinkButton></div>
                </div>
                : <div className="flex flex-col items-start gap-[8px]">
                    <Button label={running ? 'Go on with your exam' : 'Start the exam'} icon="fa-solid fa-play" isLoading={saving} onClick={running ? handleStart : ()=>setAsking(true)}></Button>
                    <ErrorText message={startError}></ErrorText>
                </div>
            }
            <AttemptList attempts={attempts} onOpen={onOpen}></AttemptList>
            {isAsking && <ConfirmModal icon="fa-stopwatch" title="Start the Exam?" text={`You have ${formatLength(exam.timeLimitSeconds)}. The clock does not stop when you leave the page.`} label="Start" action={handleStart} onClose={()=>setAsking(false)}></ConfirmModal>}
        </div>
    )
}
