import {useState} from 'react'
import {AnswerField} from './AnswerField.tsx'
import {QuestionNavigator} from './QuestionNavigator.tsx'
import {Button} from '../common/Button.tsx'
import {ConfirmModal} from '../modal/ConfirmModal.tsx'
import {countWord} from '../../utils/format.ts'
import {isAnswered} from '../../utils/isAnswered.ts'
import type {QuestionStageProps} from '../../interfaces/types.ts'

const saveLooks : {[state:string]:{icon:string; text:string}} = {
    saving:{icon:'fa-solid fa-spinner fa-spin' , text:'Saving'},
    saved:{icon:'fa-solid fa-circle-check' , text:'Saved'},
    failed:{icon:'fa-solid fa-triangle-exclamation' , text:'Not saved'}
};

// one question at a time , with the list of all questions beside it
export function QuestionStage({questions , answers , note , isSubmitting , onAnswer , onFiles , onSubmit , stateOf , onRetry} : QuestionStageProps){
    const [current , setCurrent] = useState<number>(0);
    const [isAsking , setAsking] = useState<boolean>(false);
    const question = questions[current];
    const openCount = questions.filter((item)=>!isAnswered(answers[item.id])).length;
    const saveState = stateOf?.(question.id) ?? '';
    const saveLook = saveLooks[saveState];

    function handlePick(index:number){
        setCurrent(index);
        window.scrollTo(0 , 0);
    }

    return(
        <div className="flex max-lg:flex-col justify-between items-start gap-y-[28px]">
            <div className="w-[68%] max-lg:w-[100%] flex flex-col gap-[20px]">
                <div className="flex flex-wrap justify-between items-center gap-[12px]">
                    <p className="label">Question {current + 1} of {questions.length}</p>
                    {saveLook && <p className="label"><i className={saveLook.icon}></i> {saveLook.text} {saveState==='failed' && <Button label="Try again" variant="btn-text" onClick={()=>onRetry?.(question.id)}></Button>}</p>}
                </div>
                <h2 className="whitespace-pre-line wrap-anywhere">{question.body}</h2>
                <AnswerField key={question.id} question={question} answer={answers[question.id] ?? null} onAnswer={(answer)=>onAnswer(question.id , answer)} onFiles={(files)=>onFiles?.(question.id , files)}></AnswerField>
                <div className="flex flex-wrap justify-between gap-[12px] mt-[12px]">
                    <Button label="Previous" icon="fa-solid fa-arrow-left" variant="btn-quiet" isDisabled={current===0} onClick={()=>handlePick(current - 1)}></Button>
                    {current < questions.length - 1 ? <Button label="Next" icon="fa-solid fa-arrow-right" onClick={()=>handlePick(current + 1)}></Button> : <Button label="Hand in" icon="fa-solid fa-paper-plane" isLoading={isSubmitting} onClick={()=>setAsking(true)}></Button>}
                </div>
            </div>
            <div className="w-[28%] max-lg:w-[100%] fact-panel">
                <QuestionNavigator questions={questions} answers={answers} current={current} onPick={handlePick}></QuestionNavigator>
                <p className="small-text">{note}</p>
                {current < questions.length - 1 && <div><Button label="Hand in" icon="fa-solid fa-paper-plane" variant="btn-quiet" isLoading={isSubmitting} onClick={()=>setAsking(true)}></Button></div>}
            </div>
            {isAsking && <ConfirmModal icon="fa-paper-plane" title="Hand In Now?" text={openCount > 0 ? `${countWord(openCount , 'question')} ${openCount===1 ? 'has' : 'have'} no answer yet. You can not change anything after this.` : 'Every question has an answer. You can not change anything after this.'} label="Hand in" action={onSubmit} onClose={()=>setAsking(false)}></ConfirmModal>}
        </div>
    )
}
