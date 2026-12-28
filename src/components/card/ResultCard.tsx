import {Badge} from '../common/Badge.tsx'
import {AnswerView} from '../form/AnswerView.tsx'
import type {ResultCardProps} from '../../interfaces/types.ts'

// one marked answer : what was given , what was right and why
export function ResultCard({result , number , onFile} : ResultCardProps){
    const {question , correctSettings} = result;
    const points = result.points ?? 0;
    const isRight = result.maxMarks ? points >= result.maxMarks : points > 0;
    const isPart = points > 0 && !isRight;

    function rightAnswer(){
        if(result.correctOptionIds.length > 0){
            return question.options.filter((option)=>result.correctOptionIds.includes(option.id)).map((option)=>option.body).join(', ');
        }
        if(correctSettings.blanks){
            return correctSettings.blanks.map((answers)=>answers.join(' or ')).join(' | ');
        }
        if(correctSettings.pairs){
            return correctSettings.pairs.map((pair)=>`${pair.left} = ${pair.right}`).join(', ');
        }
        if(question.type==='ordering' && correctSettings.items){
            return correctSettings.items.join(' → ');
        }
        if(correctSettings.area){
            const {leftPercent , topPercent , widthPercent , heightPercent} = correctSettings.area;
            return `Between ${leftPercent}% and ${leftPercent + widthPercent}% from the left, ${topPercent}% and ${topPercent + heightPercent}% from the top`;
        }
        return '';
    }

    return(
        <div className="card">
            <div className="card-head">
                <p className="label">Question {number}</p>
                <Badge label={result.points===null ? 'Not marked yet' : `${points}${result.maxMarks ? ` of ${result.maxMarks}` : ''} ${points===1 && !result.maxMarks ? 'point' : 'points'}`} icon={result.points===null ? 'fa-solid fa-hourglass-half' : isRight ? 'fa-solid fa-circle-check' : isPart ? 'fa-solid fa-circle-half-stroke' : 'fa-solid fa-circle-xmark'} variant={result.points===null ? 'badge-mustard' : isRight ? 'badge-slate' : isPart ? 'badge-slate' : 'badge-dark'}></Badge>
            </div>
            <div className="card-body">
                <p className="card-title whitespace-pre-line wrap-anywhere">{question.body}</p>
                <div><p className="label mb-[4px]">Your answer</p><AnswerView type={question.type} answer={result.answer} options={question.options} onFile={onFile ? (file)=>onFile(result.answerId , file) : undefined}></AnswerView></div>
                {rightAnswer()!=='' && <div><p className="label mb-[4px]">Right answer</p><p className="wrap-anywhere">{rightAnswer()}</p></div>}
                {result.explanation && <div><p className="label mb-[4px]">Why</p><p className="whitespace-pre-line wrap-anywhere">{result.explanation}</p></div>}
                {result.feedback && <div><p className="label mb-[4px]">From your teacher</p><p className="whitespace-pre-line wrap-anywhere">{result.feedback}</p></div>}
                {result.penaltyPoints!==null && <p className="error-text"><i className="fa-solid fa-triangle-exclamation"></i> {result.penaltyPoints} points taken off: {result.penaltyReason}</p>}
            </div>
        </div>
    )
}
