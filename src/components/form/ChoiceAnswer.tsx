import {CheckOption} from '../button/CheckOption.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function ChoiceAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const picked = answer?.optionIds ?? [];
    const isMultiple = question.type==='multiple';

    function handlePick(optionId:string){
        if(!isMultiple){
            onAnswer({optionIds:[optionId]});
            return;
        }
        onAnswer({optionIds:picked.includes(optionId) ? picked.filter((id)=>id!==optionId) : [...picked , optionId]});
    }

    return(
        <div className="flex flex-col gap-[10px]">
            <p className="small-text">{isMultiple ? 'Pick every right answer' : 'Pick one answer'}</p>
            {question.options.map((option)=>(
                <CheckOption key={option.id} label={option.body} name={question.id} type={isMultiple ? 'checkbox' : 'radio'} variant="choice" isChecked={picked.includes(option.id)} onChange={()=>handlePick(option.id)}></CheckOption>
            ))}
        </div>
    )
}
