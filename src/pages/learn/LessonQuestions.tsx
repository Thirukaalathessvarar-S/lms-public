import {useEffect , useRef , useState} from 'react'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {addComment , fetchComments} from '../../store/asyncThunk/commentThunk.ts'
import {commentSchema} from '../../validation/courseSchema.ts'
import {CommentCard} from '../../components/card/CommentCard.tsx'
import {Input} from '../../components/common/Input.tsx'
import {Button} from '../../components/common/Button.tsx'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import type {LessonProps} from '../../interfaces/types.ts'

export function LessonQuestions({lesson} : LessonProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , loading , error , saving} = useSelector((state:RootState)=>state.comment);
    const [openId , setOpenId] = useState<string>('');
    const [bodyError , setBodyError] = useState<string>('');
    const formRef = useRef<HTMLFormElement | null>(null);

    useEffect(()=>{
        const request = dispatch(fetchComments({id:lesson.id , token}));
        return ()=>{
            request.abort();
        };
    },[lesson.id , token])

    async function handleAsk(formElement:HTMLFormElement){
        const form = new FormData(formElement);
        try{
            const body = await commentSchema.validate(form.get('body'));
            setBodyError('');
            await dispatch(addComment({lessonId:lesson.id , body , token})).unwrap();
            formRef.current?.reset();
            toast.success('question sent to your teacher');
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setBodyError(err.message);
                return;
            }
            toast.error(typeof err==='string' ? err : 'could not send the question');
        }
    }

    return(
        <div className="flex flex-col gap-[24px]">
            <form ref={formRef} noValidate onSubmit={(event)=>{event.preventDefault();handleAsk(event.currentTarget)}} className="flex flex-col gap-[12px]">
                <Input label="Question" name="body" placeholder="What is not clear yet?" isRequired={true} isTextarea={true} error={bodyError} onChange={()=>setBodyError('')}></Input>
                <div className="flex justify-end"><Button label="Ask the teacher" type="submit" variant="btn btn-small" isLoading={saving && openId===''}></Button></div>
            </form>
            {loading && <Loader kind="rows" count={3}></Loader>}
            {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchComments({id:lesson.id , token}))}></ErrorState>}
            {!loading && error==='' && items.length===0 && <p>Ask the first question of this lesson.</p>}
            {!loading && items.map((comment)=><CommentCard key={comment.id} comment={comment} isOpen={openId===comment.id} onToggle={()=>setOpenId(openId===comment.id ? '' : comment.id)}></CommentCard>)}
        </div>
    )
}
