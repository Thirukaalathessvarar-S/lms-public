import type {PriceNoteProps} from '../../interfaces/types.ts'

// a price is only shown for now , nobody is asked to pay
export function PriceNote({price} : PriceNoteProps){
    if(!(price > 0)){
        return null;
    }
    return <p className="small-text">No payment needed now</p>
}
