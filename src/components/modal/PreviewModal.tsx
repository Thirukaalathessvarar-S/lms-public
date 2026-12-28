import {useEffect} from 'react'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchPreview} from '../../store/asyncThunk/publicThunk.ts'
import {clearPreview} from '../../store/slice/public/publicSlice.ts'
import {Modal} from './Modal.tsx'
import {VideoPlayer} from '../common/VideoPlayer.tsx'
import {Loader} from '../common/Loader.tsx'
import {ErrorState} from '../common/ErrorState.tsx'
import type {PreviewModalProps} from '../../interfaces/types.ts'

export function PreviewModal({lessonId , onClose} : PreviewModalProps){
    const dispatch = useDispatch<AppDispatch>();
    const {preview , previewError} = useSelector((state:RootState)=>state.public);

    useEffect(()=>{
        dispatch(clearPreview());
        const request = dispatch(fetchPreview(lessonId));
        return ()=>{
            request.abort();
        };
    },[lessonId])

    return(
        <Modal title={preview?.title ?? 'Free preview'} isWide={true} onClose={onClose}>
            {!preview && previewError==='' && <Loader kind="panel"></Loader>}
            {previewError!=='' && <ErrorState message={previewError} onRetry={()=>dispatch(fetchPreview(lessonId))}></ErrorState>}
            {preview?.videoUrl && <VideoPlayer url={preview.videoUrl} title={preview.title} startSeconds={0}></VideoPlayer>}
            {preview?.notes && <p className="whitespace-pre-line wrap-anywhere body-text">{preview.notes}</p>}
        </Modal>
    )
}
