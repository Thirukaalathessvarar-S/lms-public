import toast from 'react-hot-toast'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {downloadCertificate} from '../../store/asyncThunk/certificateThunk.ts'
import {Button} from '../common/Button.tsx'
import type {CertificateDownloadProps} from '../../interfaces/types.ts'

export function CertificateDownload({certificate} : CertificateDownloadProps){
    const dispatch = useDispatch<AppDispatch>();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const savingId = useSelector((state:RootState)=>state.certificate.savingId);

    async function handleDownload(){
        try{
            await dispatch(downloadCertificate({id:certificate.id , code:certificate.certificateCode , token})).unwrap();
            toast.success('certificate saved');
        }
        catch(err){
            toast.error(typeof err==='string' ? err : 'could not download the certificate');
        }
    }

    return <Button label="Download" icon="fa-solid fa-download" variant="btn btn-small" isLoading={savingId===certificate.id} onClick={handleDownload}></Button>
}
