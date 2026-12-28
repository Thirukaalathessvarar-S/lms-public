import {useState} from 'react'
import {Button} from './Button.tsx'
import {ErrorText} from './ErrorText.tsx'
import type {StarInputProps} from '../../interfaces/types.ts'

export function StarInput({name , defaultValue , error , onChange} : StarInputProps){
    const [rating , setRating] = useState<number>(defaultValue);

    return(
        <div>
            <p className="label">Rating *</p>
            <input type="hidden" name={name} value={rating || ''}></input>
            <div className="flex items-center gap-[4px] mt-[6px]">
                {[1 , 2 , 3 , 4 , 5].map((star)=>(
                    <Button key={star} label="" icon={star <= rating ? 'fa-solid fa-star' : 'fa-regular fa-star'} title={`${star} of 5`} variant="star-button" onClick={()=>{setRating(star);onChange()}}></Button>
                ))}
                {rating > 0 && <span className="label">{rating} of 5</span>}
            </div>
            <ErrorText message={error}></ErrorText>
        </div>
    )
}
