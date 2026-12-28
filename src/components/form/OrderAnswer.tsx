import {Button} from '../common/Button.tsx'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function OrderAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const order = answer?.items ?? question.settings.items ?? [];

    function handleMove(index:number , step:number){
        const next = [...order];
        const [item] = next.splice(index , 1);
        next.splice(index + step , 0 , item);
        onAnswer({items:next});
    }

    return(
        <div className="flex flex-col gap-[10px]">
            <p className="small-text">Move the items with the arrows until the order is right.</p>
            {order.map((item , index)=>(
                <div key={item} className="w-[80%] max-lg:w-[100%] row-card row-card-nowrap">
                    <span className="label wrap-anywhere">{index + 1}. {item}</span>
                    <span className="flex">
                        <Button label="" icon="fa-solid fa-arrow-up" title={`Move ${item} up`} variant="btn-icon" isDisabled={index===0} onClick={()=>handleMove(index , -1)}></Button>
                        <Button label="" icon="fa-solid fa-arrow-down" title={`Move ${item} down`} variant="btn-icon" isDisabled={index===order.length - 1} onClick={()=>handleMove(index , 1)}></Button>
                    </span>
                </div>
            ))}
            {!answer && <div><Button label="Keep this order" icon="fa-solid fa-check" variant="btn-quiet btn-small" onClick={()=>onAnswer({items:order})}></Button></div>}
        </div>
    )
}
