import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchQuizzes} from '../../store/asyncThunk/quizThunk.ts'
import {formatLength} from '../../utils/format.ts'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {Badge} from '../../components/common/Badge.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {LessonProps} from '../../interfaces/types.ts'

export function LessonQuizzes({lesson} : LessonProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , loading , error} = useSelector((state:RootState)=>state.quiz);

    useEffect(()=>{
        const request = dispatch(fetchQuizzes({id:lesson.id , token}));
        return ()=>{
            request.abort();
        };
    },[lesson.id , token])

    if(loading){
        return <Loader kind="rows" count={2}></Loader>
    }
    if(error!==''){
        return <ErrorState message={error} onRetry={()=>dispatch(fetchQuizzes({id:lesson.id , token}))}></ErrorState>
    }
    if(items.length===0){
        return <p>No quiz on this lesson.</p>
    }
    return(
        <div className="flex flex-col gap-[10px]">
            {items.map((quiz)=>(
                <div key={quiz.id} className="row-card">
                    <div className="w-[70%] max-sm:w-[100%]">
                        <p className="card-title wrap-anywhere">{quiz.title} {quiz.isRequired && <Badge label="Required" icon="fa-solid fa-flag" variant="badge-mustard"></Badge>}</p>
                        <p className="small-text">{quiz.type==='practice' ? 'Practice' : 'Quiz'}, {quiz.passPercent}% to pass{quiz.timeLimitSeconds ? `, ${formatLength(quiz.timeLimitSeconds)}` : ''}</p>
                    </div>
                    <LinkButton to={`/quizzes/${quiz.id}`} label="Open" variant="btn btn-small"></LinkButton>
                </div>
            ))}
        </div>
    )
}
