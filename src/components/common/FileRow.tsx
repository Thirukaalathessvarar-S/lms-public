import {formatBytes} from '../../utils/fileCheck.ts'
import {Button} from './Button.tsx'
import type {FileRowProps} from '../../interfaces/types.ts'

export function FileRow({name , sizeBytes , onOpen , onRemove} : FileRowProps){
    return(
        <div className="row-card">
            <span className="flex items-center gap-[10px] label wrap-anywhere"><i className="fa-solid fa-file"></i>{name}<span className="small-text whitespace-nowrap">{formatBytes(sizeBytes)}</span></span>
            <span className="flex items-center gap-[12px]">
                {onOpen && <Button label="Open" variant="btn-text" onClick={onOpen}></Button>}
                {onRemove && <Button label="Remove" variant="btn-text" onClick={onRemove}></Button>}
            </span>
        </div>
    )
}
