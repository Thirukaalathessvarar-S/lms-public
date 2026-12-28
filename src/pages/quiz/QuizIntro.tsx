import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {startQuiz} from '../../store/asyncThunk/quizThunk.ts'
import {formatLength} from '../../utils/format.ts'
import {AttemptList} from '../../components/card/AttemptList.tsx'
import {StatBlock} from '../../components/common/StatBlock.tsx'
import {Button} from '../../components/common/Button.tsx'
import type {QuizIntroProps} from '../../interfaces/types.ts'

export function QuizIntro({quiz , onOpen} : QuizIntroProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {attempts , saving} = useSelector((state:RootState)=>state.quiz);
    const isOpen = attempts.some((attempt)=>attempt.status==='in_progress');

    async function handleStart(){
        try{
            await dispatch(startQuiz({id:quiz.id , token})).unwrap();
            window.scrollTo(0 , 0);
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not start the quiz');
        }
    }

    return(
        <div className="w-[70%] max-lg:w-[100%] mx-auto flex flex-col gap-[28px]">
            <div><h1>{quiz.title}</h1><p className="mt-[8px]">{quiz.isRequired ? 'You need to pass this quiz to finish the course. ' : ''}You can try as often as you like. The right answers show at the end.</p></div>
            <div className="flex flex-wrap justify-between gap-y-[12px]">
                <div className="w-[48.5%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-bullseye" value={`${quiz.passPercent}%`} label="to pass"></StatBlock></div>
                <div className="w-[48.5%] max-sm:w-[100%]"><StatBlock icon="fa-solid fa-clock" value={quiz.timeLimitSeconds ? formatLength(quiz.timeLimitSeconds) : 'No limit'} label="time"></StatBlock></div>
            </div>
            <div><Button label={isOpen ? 'Go on with your try' : attempts.length > 0 ? 'Try again' : 'Start the quiz'} icon="fa-solid fa-play" isLoading={saving} onClick={handleStart}></Button></div>
            <AttemptList attempts={attempts} onOpen={onOpen}></AttemptList>
        </div>
    )
}
