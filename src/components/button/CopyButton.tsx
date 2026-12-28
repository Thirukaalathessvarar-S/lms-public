import toast from 'react-hot-toast'
import {Button} from '../common/Button.tsx'
import type {CopyButtonProps} from '../../interfaces/types.ts'

export function CopyButton({text , title} : CopyButtonProps){
    async function handleCopy(){
        try{
            await navigator.clipboard.writeText(text);
            toast.success('copied');
        }
        catch{
            toast.error('could not copy, select the text and copy it');
        }
    }

    return <Button label="" icon="fa-solid fa-copy" title={title} variant="btn-icon" onClick={handleCopy}></Button>
}
