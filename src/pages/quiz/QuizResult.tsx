import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {ResultSummary} from '../../components/card/ResultSummary.tsx'
import {ResultCard} from '../../components/card/ResultCard.tsx'
import {Button} from '../../components/common/Button.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'
import type {AttemptResultProps} from '../../interfaces/types.ts'

export function QuizResult({exitTo , exitLabel , onClose} : AttemptResultProps){
    const attempt = useSelector((state:RootState)=>state.quiz.attempt);

    if(!attempt){
        return null;
    }
    return(
        <div className="w-[78%] max-lg:w-[100%] mx-auto flex flex-col gap-[28px]">
            <h1>Your Result</h1>
            <ResultSummary percent={attempt.scorePercent} passPercent={attempt.passPercent} isPassed={attempt.isPassed} text={attempt.isPassed ? 'Well done. Go on with the next lesson.' : 'Look at the answers below, then try again.'}>
                <LinkButton to={exitTo} label={exitLabel} variant={attempt.isPassed ? 'btn' : 'btn-quiet'}></LinkButton>
                <Button label={attempt.isPassed ? 'All tries' : 'Try again'} variant={attempt.isPassed ? 'btn-quiet' : 'btn'} onClick={onClose}></Button>
            </ResultSummary>
            {(attempt.results ?? []).map((result , index)=><ResultCard key={result.answerId} result={result} number={index + 1}></ResultCard>)}
        </div>
    )
}
