import {useRef , useState} from 'react'
import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {openSubmissionFile , saveSubmission} from '../../store/asyncThunk/assignmentThunk.ts'
import {acceptOf , checkFiles , formatBytes} from '../../utils/fileCheck.ts'
import {isPast} from '../../utils/format.ts'
import {Input} from '../../components/common/Input.tsx'
import {FileInput} from '../../components/common/FileInput.tsx'
import {FileRow} from '../../components/common/FileRow.tsx'
import {Button} from '../../components/common/Button.tsx'
import {ErrorText} from '../../components/common/ErrorText.tsx'
import {ConfirmModal} from '../../components/modal/ConfirmModal.tsx'
import type {AnswerFormProps , StoredFile} from '../../interfaces/types.ts'

export function AnswerForm({assignment , submission} : AnswerFormProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const saving = useSelector((state:RootState)=>state.assignment.saving);
    const [kept , setKept] = useState<StoredFile[]>(submission?.files ?? []);
    const [added , setAdded] = useState<File[]>([]);
    const [fileError , setFileError] = useState<string>('');
    const [formError , setFormError] = useState<string>('');
    const [isAsking , setAsking] = useState<boolean>(false);
    const formRef = useRef<HTMLFormElement | null>(null);
    const isHandedIn = submission?.status==='submitted';
    const isLate = isPast(assignment.dueAt);

    function handleFiles(files:File[]){
        const problem = checkFiles(files , assignment.allowedFileTypes , assignment.maxFileSizeBytes);
        setFileError(problem);
        if(problem===''){
            setFormError('');
            setAdded((prev)=>[...prev , ...files]);
        }
    }

    function readText(){
        return formRef.current ? String(new FormData(formRef.current).get('textAnswer') ?? '').trim() : '';
    }

    // an empty answer is stopped here , the api refuses it too
    function handleAsk(){
        if(readText()==='' && kept.length===0 && added.length===0){
            setFormError('Answer is empty, write something or add a file');
            return;
        }
        setAsking(true);
    }

    async function handleSave(isSubmit:boolean){
        try{
            const saved = await dispatch(saveSubmission({assignmentId:assignment.id , textAnswer:readText() , files:kept , newFiles:added , isSubmit , token})).unwrap();
            setKept(saved.files);
            setAdded([]);
            toast.success(isSubmit ? 'your work is handed in' : isHandedIn ? 'changes saved' : 'draft saved');
        }
        catch(err){
            setFormError(typeof err==='string' ? err : 'could not save your answer');
        }
    }

    async function handleOpen(file:StoredFile){
        try{
            await dispatch(openSubmissionFile({id:submission?.id ?? '' , file , token})).unwrap();
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not open the file');
        }
    }

    return(
        <form ref={formRef} noValidate onSubmit={(event)=>{event.preventDefault();handleAsk()}} className="flex flex-col gap-[20px]">
            <h2>Your Work</h2>
            {assignment.allowsText && <Input label="Answer" name="textAnswer" defaultValue={submission?.textAnswer ?? ''} placeholder="Write your answer" isTextarea={true} onChange={()=>setFormError('')}></Input>}
            {assignment.allowsFiles && <FileInput label={`Files (${assignment.allowedFileTypes.join(', ')}, up to ${formatBytes(assignment.maxFileSizeBytes)} each)`} accept={acceptOf(assignment.allowedFileTypes)} isMultiple={true} isDisabled={saving} error={fileError} onChange={handleFiles}></FileInput>}
            {kept.map((file)=><FileRow key={file.key} name={file.name} sizeBytes={file.sizeBytes} onOpen={()=>handleOpen(file)} onRemove={()=>setKept(kept.filter((item)=>item.key!==file.key))}></FileRow>)}
            {added.map((file , index)=><FileRow key={`${file.name}-${index}`} name={file.name} sizeBytes={file.size} onRemove={()=>setAdded(added.filter((_ , place)=>place!==index))}></FileRow>)}
            {isLate && <p className="label"><i className="fa-solid fa-triangle-exclamation"></i> The due date is over. {isHandedIn ? 'Saving a change now counts as late.' : 'Your work counts as late.'}</p>}
            <ErrorText message={formError}></ErrorText>
            <div className="flex flex-wrap justify-end gap-[12px]">
                {isHandedIn ? <Button label="Save changes" isLoading={saving} onClick={()=>handleSave(false)}></Button> : <><Button label="Save draft" variant="btn-quiet" isDisabled={saving} onClick={()=>handleSave(false)}></Button><Button label="Hand in" type="submit" icon="fa-solid fa-paper-plane" isLoading={saving}></Button></>}
            </div>
            {isAsking && <ConfirmModal icon="fa-paper-plane" title="Hand In Your Work?" text="You can still change it until your teacher marks it." label="Hand in" action={()=>handleSave(true)} onClose={()=>setAsking(false)}></ConfirmModal>}
        </form>
    )
}
