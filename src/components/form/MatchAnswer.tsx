import {Select} from '../common/Select.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function MatchAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const lefts = question.settings.lefts ?? [];
    const matches = answer?.matches ?? lefts.map(()=>'');
    const options = (question.settings.rights ?? []).map((right)=>({value:right , label:right}));

    return(
        <div className="flex flex-col gap-[14px]">
            {lefts.map((left , index)=>(
                <div key={left} className="w-[70%] max-lg:w-[100%]"><Select label={left} name={`${question.id}-${index}`} options={options} defaultValue={matches[index]} placeholder="Choose the match" onChange={(value)=>onAnswer({matches:matches.map((item , place)=>place===index ? value : item)})}></Select></div>
            ))}
        </div>
    )
}
