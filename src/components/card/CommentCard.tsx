import {useEffect , useRef , useState} from 'react'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {addComment , fetchReplies , likeComment} from '../../store/asyncThunk/commentThunk.ts'
import {commentSchema} from '../../validation/courseSchema.ts'
import {CommentBody} from './CommentBody.tsx'
import {Input} from '../common/Input.tsx'
import {Button} from '../common/Button.tsx'
import {Badge} from '../common/Badge.tsx'
import type {CommentCardProps} from '../../interfaces/types.ts'

export function CommentCard({comment , isOpen , onToggle} : CommentCardProps){
    const dispatch = useDispatch<AppDispatch>();
    const {accessToken , user} = useSelector((state:RootState)=>state.auth);
    const {replies , saving} = useSelector((state:RootState)=>state.comment);
    const [bodyError , setBodyError] = useState<string>('');
    const formRef = useRef<HTMLFormElement | null>(null);
    const token = accessToken ?? '';
    const isMine = comment.authorId===user?.id;
    const shownReplies = replies.filter((reply)=>reply.parentId===comment.id);

    useEffect(()=>{
        if(!isOpen){
            return;
        }
        const request = dispatch(fetchReplies({id:comment.id , token}));
        return ()=>{
            request.abort();
        };
    },[isOpen , comment.id , token])

    async function handleLike(){
        try{
            await dispatch(likeComment({id:comment.id , token})).unwrap();
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not save the like');
        }
    }

    async function handleReply(formElement:HTMLFormElement){
        const form = new FormData(formElement);
        try{
            const body = await commentSchema.validate(form.get('reply'));
            setBodyError('');
            await dispatch(addComment({lessonId:comment.lessonId , parentId:comment.id , body , token})).unwrap();
            formRef.current?.reset();
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setBodyError(err.message.replace('Question' , 'Reply'));
                return;
            }
            toast.error(typeof err==='string' ? err : 'could not send the reply');
        }
    }

    return(
        <div className="flex flex-col gap-[10px]">
            <CommentBody comment={comment}></CommentBody>
            <div className="flex flex-wrap items-center gap-[16px] pl-[56px] max-sm:pl-[0px]">
                {comment.isApproved ? <Button label={isOpen ? 'Hide answers' : 'Show answers'} icon="fa-solid fa-comment" variant="btn-text" onClick={onToggle}></Button> : <Badge label="Waiting for the teacher" icon="fa-solid fa-hourglass-half" variant="badge-mustard"></Badge>}
                <Button label={String(comment.likesCount)} icon="fa-solid fa-thumbs-up" title="Helpful" variant="btn-text" onClick={handleLike}></Button>
            </div>
            {isOpen &&
                <div className="flex flex-col gap-[16px] pl-[56px] max-sm:pl-[20px]">
                    {shownReplies.map((reply)=><CommentBody key={reply.id} comment={reply}></CommentBody>)}
                    {isMine &&
                        <form ref={formRef} noValidate onSubmit={(event)=>{event.preventDefault();handleReply(event.currentTarget)}} className="flex flex-col gap-[10px]">
                            <Input label="Reply" name="reply" isRequired={true} isTextarea={true} error={bodyError} onChange={()=>setBodyError('')}></Input>
                            <div className="flex justify-end"><Button label="Send reply" type="submit" variant="btn btn-small" isLoading={saving}></Button></div>
                        </form>
                    }
                </div>
            }
        </div>
    )
}
