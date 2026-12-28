import {Button} from './Button.tsx'
import type {PaginationProps} from '../../interfaces/types.ts'

export function Pagination({currentPage , pageSize , total , onPage} : PaginationProps){
    const totalPages = Math.ceil(total / pageSize);
    const start = (currentPage - 1) * pageSize;
    const pages = Array.from({length:totalPages} , (_ , index)=>index + 1).filter((page)=>page===1 || page===totalPages || Math.abs(page - currentPage) < 2);

    if(totalPages < 2){
        return null;
    }
    return(
        <div className="flex flex-wrap justify-between items-center gap-[16px] mt-[32px]">
            <p className="small-text">Showing {start + 1} to {Math.min(start + pageSize , total)} of {total}</p>
            <div className="flex flex-wrap items-center gap-[8px]">
                <Button label="" icon="fa-solid fa-chevron-left" title="Previous page" variant="chip" isDisabled={currentPage===1} onClick={()=>onPage(currentPage - 1)}></Button>
                {pages.map((page , index)=>(
                    <span key={page} className="flex items-center gap-[8px]">
                        {index > 0 && page - pages[index - 1] > 1 && <span className="label">...</span>}
                        <Button label={String(page)} title={`Page ${page}`} variant={page===currentPage ? 'chip-active' : 'chip'} onClick={()=>onPage(page)}></Button>
                    </span>
                ))}
                <Button label="" icon="fa-solid fa-chevron-right" title="Next page" variant="chip" isDisabled={currentPage===totalPages} onClick={()=>onPage(currentPage + 1)}></Button>
            </div>
        </div>
    )
}
