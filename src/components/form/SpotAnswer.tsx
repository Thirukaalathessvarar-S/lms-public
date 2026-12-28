import {useRef} from 'react'
import type {AnswerFieldProps} from '../../interfaces/types.ts'

export function SpotAnswer({question , answer , onAnswer} : AnswerFieldProps){
    const imageRef = useRef<HTMLImageElement | null>(null);

    // the place is kept in percent , so it fits every screen size
    function handleSpot(clientX:number , clientY:number){
        const box = imageRef.current?.getBoundingClientRect();
        if(!box){
            return;
        }
        onAnswer({xPercent:Math.round((clientX - box.left) / box.width * 1000) / 10 , yPercent:Math.round((clientY - box.top) / box.height * 1000) / 10});
    }

    if(!question.settings.imageUrl){
        return <p className="error-text"><i className="fa-solid fa-triangle-exclamation"></i> The picture did not load. Load the page again.</p>
    }
    return(
        <div className="flex flex-col gap-[10px]">
            <p className="small-text">{answer?.xPercent===undefined ? 'Click the right place on the picture' : 'Place picked. Click again to change it.'}</p>
            <div className="hotspot-box">
                <img ref={imageRef} src={question.settings.imageUrl} alt="The picture of this question" onClick={(event)=>handleSpot(event.clientX , event.clientY)} className="w-[100%] block"></img>
                {answer?.xPercent!==undefined && <span className="hotspot-dot" style={{left:`${answer.xPercent}%` , top:`${answer.yPercent}%`}}></span>}
            </div>
        </div>
    )
}
