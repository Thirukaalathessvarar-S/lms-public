import {useEffect , useState} from 'react'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {addReview , deleteReview , editReview , fetchMyReview} from '../../store/asyncThunk/reviewThunk.ts'
import {reviewSchema} from '../../validation/courseSchema.ts'
import {collectErrors} from '../../utils/collectErrors.ts'
import {StarInput} from '../../components/common/StarInput.tsx'
import {Input} from '../../components/common/Input.tsx'
import {Button} from '../../components/common/Button.tsx'
import {Loader} from '../../components/common/Loader.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {StatusBadge} from '../../components/common/StatusBadge.tsx'
import {ConfirmModal} from '../../components/modal/ConfirmModal.tsx'
import type {CoursePanelProps , ReviewErrors , ReviewField , ReviewValues} from '../../interfaces/types.ts'

const stateTexts : {[status:string]:string} = {
    pending:'Your review is being checked. It shows on the course page after that. You can write it again until then.',
    approved:'Your review is on the course page. A change is checked again first.',
    rejected:'Your review was not published. You can write it again.'
};

export function MyReview({courseId} : CoursePanelProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {mine , loading , error , saving} = useSelector((state:RootState)=>state.review);
    const [errors , setErrors] = useState<ReviewErrors>({});
    const [isDeleting , setDeleting] = useState<boolean>(false);

    useEffect(()=>{
        const request = dispatch(fetchMyReview({id:courseId , token}));
        return ()=>{
            request.abort();
        };
    },[courseId , token])

    function clearError(field:ReviewField){
        setErrors((prev)=>({...prev , [field]:''}));
    }

    async function handleSubmit(formElement:HTMLFormElement){
        const data = Object.fromEntries(new FormData(formElement));
        try{
            const values: ReviewValues = await reviewSchema.validate(data , {abortEarly:false});
            setErrors({});
            if(mine){
                await dispatch(editReview({id:mine.id , rating:values.rating , body:values.body , token})).unwrap();
            }
            else{
                await dispatch(addReview({body:{courseId , rating:values.rating , body:values.body} , token})).unwrap();
            }
            toast.success('review sent, it shows after a check');
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setErrors(collectErrors(err));
                return;
            }
            toast.error(typeof err==='string' ? err : 'could not send the review');
        }
    }

    async function handleDelete(){
        try{
            await dispatch(deleteReview({id:mine?.id ?? '' , token})).unwrap();
            toast.success('review deleted');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not delete the review');
        }
    }

    if(loading){
        return <Loader kind="panel"></Loader>
    }
    if(error!==''){
        return <ErrorState message={error} onRetry={()=>dispatch(fetchMyReview({id:courseId , token}))}></ErrorState>
    }
    return(
        <div className="flex flex-col gap-[24px]">
            <h1>Your Review</h1>
            {mine && <div className="fact-panel"><div><StatusBadge status={mine.status}></StatusBadge></div><p>{stateTexts[mine.status]}</p></div>}
            <form key={`${mine?.id}-${mine?.status}`} noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="flex flex-col gap-[20px]">
                <StarInput name="rating" defaultValue={mine?.rating ?? 0} error={errors.rating} onChange={()=>clearError('rating')}></StarInput>
                <Input label="Review" name="body" defaultValue={mine?.body ?? ''} placeholder="What helped you? What could be better?" isRequired={true} isTextarea={true} error={errors.body} onChange={()=>clearError('body')}></Input>
                <div className="flex flex-wrap justify-end gap-[12px]">
                    {mine && <Button label="Delete review" icon="fa-solid fa-trash" variant="btn-quiet" onClick={()=>setDeleting(true)}></Button>}
                    <Button label={mine ? 'Send again' : 'Send review'} type="submit" isLoading={saving}></Button>
                </div>
            </form>
            {isDeleting && <ConfirmModal icon="fa-trash" title="Delete Your Review?" text="It disappears from the course page. You can write a new one later." label="Delete" variant="btn-danger" action={handleDelete} onClose={()=>setDeleting(false)}></ConfirmModal>}
        </div>
    )
}
