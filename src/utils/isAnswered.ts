import type {AnswerValue} from '../interfaces/types.ts'

export function isAnswered(answer:AnswerValue | null | undefined){
    if(!answer){
        return false;
    }
    const list = answer.optionIds ?? answer.files ?? answer.items;
    if(list){
        return list.length > 0;
    }
    const words = answer.blanks ?? answer.matches;
    if(words){
        return words.every((word)=>word.trim()!=='');
    }
    return answer.xPercent!==undefined || !!answer.code?.trim() || !!answer.text?.trim();
}
