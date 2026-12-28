import {FileRow} from '../common/FileRow.tsx'
import type {AnswerViewProps} from '../../interfaces/types.ts'

// a saved answer in plain words
export function AnswerView({type , answer , options , onFile} : AnswerViewProps){
    if(!answer){
        return <p>No answer</p>
    }
    if(type==='code'){
        return <pre className="code-box">{answer.code || 'no code'}</pre>
    }
    if(type==='file_upload'){
        return <div className="flex flex-col gap-[8px]">{(answer.files ?? []).map((file)=><FileRow key={file.key} name={file.name} sizeBytes={file.sizeBytes} onOpen={onFile ? ()=>onFile(file) : undefined}></FileRow>)}</div>
    }

    function answerText(){
        if(type==='fill_blank'){
            return (answer?.blanks ?? []).map((blank)=>blank || '-').join(' | ');
        }
        if(type==='matching'){
            return (answer?.matches ?? []).map((match)=>match || '-').join(' | ');
        }
        if(type==='ordering'){
            return (answer?.items ?? []).join(' → ');
        }
        if(type==='hotspot'){
            return `Place at ${answer?.xPercent}% from the left and ${answer?.yPercent}% from the top`;
        }
        if(type==='essay'){
            return answer?.text;
        }
        return (answer?.optionIds ?? []).map((id)=>options?.find((option)=>option.id===id)?.body ?? 'an option that was removed').join(', ');
    }

    return <p className="whitespace-pre-line wrap-anywhere">{answerText()}</p>
}
