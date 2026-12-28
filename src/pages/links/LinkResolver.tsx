import {useEffect , useState} from 'react'
import {Navigate , useParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchLesson} from '../../store/asyncThunk/lessonThunk.ts'
import {fetchExamAttempt} from '../../store/asyncThunk/examThunk.ts'
import {fetchQuizAttempt} from '../../store/asyncThunk/quizThunk.ts'
import {isId} from '../../utils/links.ts'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {LinkResolverProps} from '../../interfaces/types.ts'

// the emails know only one id , the record behind it says which page to open
export function LinkResolver({kind} : LinkResolverProps){
    const {id} = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const [target , setTarget] = useState<string>('');
    const [problem , setProblem] = useState<string>('');

    useEffect(()=>{
        let isLeft = false;
        const query = {id:id ?? '' , token};

        async function findTarget(){
            if(kind==='lesson'){
                const lesson = await dispatch(fetchLesson(query)).unwrap();
                return `/learn/${lesson.courseId}?lesson=${lesson.id}`;
            }
            if(kind==='exam'){
                const attempt = await dispatch(fetchExamAttempt(query)).unwrap();
                return `/exams/${attempt.examId}?attempt=${attempt.id}`;
            }
            const attempt = await dispatch(fetchQuizAttempt(query)).unwrap();
            return `/quizzes/${attempt.quizId}?attempt=${attempt.id}`;
        }

        async function openLink(){
            try{
                const path = await findTarget();
                if(!isLeft){
                    setTarget(path);
                }
            }
            catch(err){
                if(!isLeft){
                    setProblem(typeof err==='string' ? err : 'could not open this link');
                }
            }
        }

        if(isId(query.id)){
            openLink();
        }
        return ()=>{
            isLeft = true;
        };
    },[kind , id , token])

    if(target!==''){
        return <Navigate to={target} replace={true}></Navigate>
    }
    if(problem!=='' || !isId(id ?? '')){
        return <ErrorState message={problem || 'This link is not complete'}><LinkButton to="/my-courses" label="My courses"></LinkButton></ErrorState>
    }
    return <Loader kind="page"></Loader>
}
