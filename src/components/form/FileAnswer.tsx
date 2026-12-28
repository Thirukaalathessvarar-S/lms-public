import {useState} from 'react'
import {MAX_FILE_BYTES , acceptOf , checkFiles , formatBytes} from '../../utils/fileCheck.ts'
import {FileInput} from '../common/FileInput.tsx'
import {FileRow} from '../common/FileRow.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function FileAnswer({question , answer , onAnswer , onFiles} : AnswerFieldProps){
    const [fileError , setFileError] = useState<string>('');
    const types = question.settings.allowedFileTypes ?? [];
    const maxBytes = question.settings.maxFileSizeBytes ?? MAX_FILE_BYTES;
    const files = answer?.files ?? [];

    function handleFiles(picked:File[]){
        const problem = checkFiles(picked , types , maxBytes);
        setFileError(problem);
        if(problem==='' && picked.length > 0){
            onFiles?.(picked);
        }
    }

    return(
        <div className="flex flex-col gap-[12px]">
            <FileInput label={`Files (${types.join(', ')}, up to ${formatBytes(maxBytes)} each)`} accept={acceptOf(types)} isMultiple={true} error={fileError} onChange={handleFiles}></FileInput>
            {files.map((file)=><FileRow key={file.key} name={file.name} sizeBytes={file.sizeBytes} onRemove={()=>onAnswer({files:files.filter((item)=>item.key!==file.key)})}></FileRow>)}
        </div>
    )
}
