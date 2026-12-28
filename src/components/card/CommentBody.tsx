import {useState} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {deleteComment , editComment} from '../../store/asyncThunk/commentThunk.ts'
import {formatDateTime} from '../../utils/format.ts'
import {Avatar} from '../common/Avatar.tsx'
import {Badge} from '../common/Badge.tsx'
import {RowMenu} from '../common/RowMenu.tsx'
import {TextEditModal} from '../modal/TextEditModal.tsx'
import {ConfirmModal} from '../modal/ConfirmModal.tsx'
import type {CommentBodyProps} from '../../interfaces/types.ts'

// one question or answer , its writer can change or delete it
export function CommentBody({comment} : CommentBodyProps){
    const dispatch = useDispatch<AppDispatch>();
    const {accessToken , user} = useSelector((state:RootState)=>state.auth);
    const saving = useSelector((state:RootState)=>state.comment.saving);
    const [modal , setModal] = useState<string>('');
    const token = accessToken ?? '';
    const isMine = comment.authorId===user?.id;

    async function handleEdit(body:string){
        try{
            await dispatch(editComment({id:comment.id , body , token})).unwrap();
            setModal('');
            toast.success('changes saved');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not save the changes');
        }
    }

    async function handleDelete(){
        try{
            await dispatch(deleteComment({id:comment.id , token})).unwrap();
            toast.success('deleted');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not delete it');
        }
    }

    return(
        <div className="flex items-start gap-[14px]">
            <Avatar name={comment.authorName}></Avatar>
            <div className="flex-1 flex flex-col gap-[4px]">
                <div className="flex flex-wrap items-center gap-x-[10px] gap-y-[4px]"><span className="label">{comment.authorName}</span>{comment.authorRole!=='student' && <Badge label="Teacher" icon="fa-solid fa-chalkboard-user" variant="badge-slate"></Badge>}<span className="caption">{formatDateTime(comment.createdAt)}{comment.isEdited && ', edited'}</span></div>
                <p className="wrap-anywhere whitespace-pre-line">{comment.body}</p>
            </div>
            {isMine && <RowMenu title="Change or delete" actions={[{label:'Edit' , icon:'fa-solid fa-pen' , onPick:()=>setModal('edit')} , {label:'Delete' , icon:'fa-solid fa-trash' , onPick:()=>setModal('delete')}]}></RowMenu>}
            {modal==='edit' && <TextEditModal title="Edit Your Text" label="Text" value={comment.body} isSaving={saving} action={handleEdit} onClose={()=>setModal('')}></TextEditModal>}
            {modal==='delete' && <ConfirmModal icon="fa-trash" title="Delete This?" text="It disappears for everyone, with its answers." label="Delete" variant="btn-danger" action={handleDelete} onClose={()=>setModal('')}></ConfirmModal>}
        </div>
    )
}
