import type {LoaderProps} from '../../interfaces/types.ts'

// sage blocks in the shape of what is loading
export function Loader({kind , count = 4} : LoaderProps){
    const items = Array.from({length:count} , (_ , index)=>index);

    if(kind==='cards'){
        return(
            <div className="card-row">
                {items.map((item)=>(
                    <div key={item} className="card-cell flex flex-col gap-[12px]"><div className="loading-block w-[100%] aspect-video"></div><div className="loading-block w-[90%] py-[10px]"></div><div className="loading-block w-[60%] py-[8px]"></div></div>
                ))}
            </div>
        )
    }
    if(kind==='rows'){
        return(
            <div className="flex flex-col gap-[12px]">
                {items.map((item)=><div key={item} className="loading-block w-[100%] py-[32px]"></div>)}
            </div>
        )
    }
    if(kind==='panel'){
        return <div className="loading-block w-[100%] py-[90px]"></div>
    }
    return(
        <div className="flex max-lg:flex-col gap-[32px]">
            <div className="w-[65%] max-lg:w-[100%] flex flex-col gap-[16px]"><div className="loading-block w-[70%] py-[18px]"></div><div className="loading-block w-[40%] py-[10px]"></div><div className="loading-block w-[100%] py-[140px]"></div></div>
            <div className="w-[35%] max-lg:w-[100%] flex flex-col gap-[16px]"><div className="loading-block w-[100%] py-[100px]"></div><div className="loading-block w-[100%] py-[24px]"></div></div>
        </div>
    )
}
