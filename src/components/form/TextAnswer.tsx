import {Input} from '../common/Input.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function TextAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const blankCount = question.settings.blankCount ?? 0;
    const blanks = Array.from({length:blankCount} , (_ , index)=>answer?.blanks?.[index] ?? '');

    if(question.type==='essay'){
        return <Input label="Your answer" name={question.id} defaultValue={answer?.text ?? ''} placeholder="Write your answer" isTextarea={true} onChange={(value)=>onAnswer(value.trim()==='' ? null : {text:value})}></Input>
    }

    function handleBlank(index:number , value:string){
        const next = blanks.map((blank , place)=>place===index ? value : blank);
        onAnswer(next.every((blank)=>blank.trim()==='') ? null : {blanks:next});
    }

    return(
        <div className="flex flex-wrap gap-x-[3%] gap-y-[12px]">
            {blanks.map((blank , index)=>(
                <div key={index} className="w-[31%] max-md:w-[48%] max-sm:w-[100%]"><Input label={`Blank ${index + 1}`} name={`${question.id}-${index}`} defaultValue={blank} autoComplete="off" onChange={(value)=>handleBlank(index , value)}></Input></div>
            ))}
        </div>
    )
}
