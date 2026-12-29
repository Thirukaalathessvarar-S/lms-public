import type {RatingProps} from '../../interfaces/types.ts'

export function Rating({average , count} : RatingProps){
    if(count===0){
        return(
            <span title="No reviews yet" className="inline-flex items-center gap-[6px] small-text">
                <span className="star-icon">
                    {[1 , 2 , 3 , 4 , 5].map((star)=><i key={star} className="fa-regular fa-star"></i>)}
                </span>
                <span>(0)</span>
            </span>
        )
    }
    return(
        <span title={`${average.toFixed(1)} out of 5`} className="inline-flex items-center gap-[6px] small-text">
            <span className="label rating-number">{average.toFixed(1)}</span>
            <span className="star-icon">
                {[1 , 2 , 3 , 4 , 5].map((star)=>(
                    <i key={star} className={average >= star - 0.25 ? 'fa-solid fa-star' : average >= star - 0.75 ? 'fa-solid fa-star-half-stroke' : 'fa-regular fa-star'}></i>
                ))}
            </span>
            {count!==undefined && <span>({count})</span>}
        </span>
    )
}
