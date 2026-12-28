import {isAnswered} from '../../utils/isAnswered.ts'
import {Button} from '../common/Button.tsx'
import type {QuestionNavigatorProps} from '../../interfaces/types.ts'

export function QuestionNavigator({questions , answers , current , onPick} : QuestionNavigatorProps){
    const doneCount = questions.filter((question)=>isAnswered(answers[question.id])).length;

    return(
        <div className="flex flex-col gap-[12px]">
            <p className="card-title">{doneCount} of {questions.length} answered</p>
            <div className="flex flex-wrap gap-[8px]">
                {questions.map((question , index)=>{
                    const isDone = isAnswered(answers[question.id]);
                    return <Button key={question.id} label={String(index + 1)} icon={isDone ? 'fa-solid fa-check' : 'fa-regular fa-circle'} title={`Question ${index + 1}, ${isDone ? 'answered' : 'open'}`} variant={index===current ? 'number-chip number-chip-active' : 'number-chip'} onClick={()=>onPick(index)}></Button>
                })}
            </div>
        </div>
    )
}
