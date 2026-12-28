import {ChoiceAnswer} from './ChoiceAnswer.tsx'
import {TextAnswer} from './TextAnswer.tsx'
import {MatchAnswer} from './MatchAnswer.tsx'
import {OrderAnswer} from './OrderAnswer.tsx'
import {SpotAnswer} from './SpotAnswer.tsx'
import {CodeAnswer} from './CodeAnswer.tsx'
import {FileAnswer} from './FileAnswer.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

// the answer box of one question , each type has its own
export function AnswerField(props : AnswerFieldProps){
    const {type} = props.question;

    if(type==='single' || type==='multiple' || type==='true_false'){
        return <ChoiceAnswer {...props}></ChoiceAnswer>
    }
    if(type==='matching'){
        return <MatchAnswer {...props}></MatchAnswer>
    }
    if(type==='ordering'){
        return <OrderAnswer {...props}></OrderAnswer>
    }
    if(type==='hotspot'){
        return <SpotAnswer {...props}></SpotAnswer>
    }
    if(type==='code'){
        return <CodeAnswer {...props}></CodeAnswer>
    }
    if(type==='file_upload'){
        return <FileAnswer {...props}></FileAnswer>
    }
    return <TextAnswer {...props}></TextAnswer>
}
