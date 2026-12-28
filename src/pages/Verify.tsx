import {useEffect , useState} from 'react'
import * as yup from 'yup'
import {useNavigate , useParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchVerifiedCertificate} from '../store/asyncThunk/certificateThunk.ts'
import {codeSchema} from '../validation/courseSchema.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {Input} from '../components/common/Input.tsx'
import {Button} from '../components/common/Button.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {VerifyResult} from '../components/card/VerifyResult.tsx'

export function Verify(){
    usePageTitle('Verify certificate');
    const {code} = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const {verified , error} = useSelector((state:RootState)=>state.certificate);
    const [codeError , setCodeError] = useState<string>('');

    useEffect(()=>{
        if(!code){
            return;
        }
        const request = dispatch(fetchVerifiedCertificate(code));
        return ()=>{
            request.abort();
        };
    },[code])

    async function handleSubmit(formElement:HTMLFormElement){
        const form = new FormData(formElement);
        try{
            const next = await codeSchema.validate(form.get('code'));
            setCodeError('');
            if(next===code){
                dispatch(fetchVerifiedCertificate(next));
                return;
            }
            navigate(`/verify/${next}`);
        }
        catch(err){
            if(err instanceof yup.ValidationError){
                setCodeError(err.message);
                return;
            }
            throw err;
        }
    }

    return(
        <section id="verify" className="page">
            <div className="container flex max-lg:flex-col justify-between items-start gap-y-[32px]">
                <div className="w-[46%] max-lg:w-[100%] flex flex-col gap-[20px]">
                    <h1>Verify a Certificate</h1>
                    <p>Every certificate has its own code. It stands at the bottom of the PDF, 40 letters and digits. The QR code on the PDF opens this page too.</p>
                    <form noValidate onSubmit={(event)=>{event.preventDefault();handleSubmit(event.currentTarget)}} className="flex flex-col gap-[16px]">
                        <Input key={code} label="Certificate code" name="code" defaultValue={code} isRequired={true} autoComplete="off" error={codeError} onChange={()=>setCodeError('')}></Input>
                        <div className="flex justify-end"><Button label="Check the code" type="submit" isLoading={!!code && !verified && error===''}></Button></div>
                    </form>
                </div>
                <div className="w-[48%] max-lg:w-[100%]">
                    {!code && <div className="fact-panel fact-panel-row"><span className="icon-box"><i className="fa-solid fa-shield-halved"></i></span><p>The result shows who earned the certificate, for which course and if it is still valid.</p></div>}
                    {code && !verified && error==='' && <Loader kind="panel"></Loader>}
                    {code && error!=='' && <ErrorState message={error==='Certificate not found' ? 'No certificate has this code' : error} onRetry={error==='Certificate not found' ? undefined : ()=>dispatch(fetchVerifiedCertificate(code))}></ErrorState>}
                    {code && error==='Certificate not found' &&
                        <div className="fact-panel">
                            <p className="card-title">How to check it again</p>
                            <p><i className="fa-solid fa-file-pdf fa-fw"></i> The code stands at the bottom of the PDF: 40 letters and digits, with no spaces. Type it again or paste it whole.</p>
                            <p><i className="fa-solid fa-qrcode fa-fw"></i> Scan the QR code on the PDF with a phone camera. It opens the right page by itself.</p>
                            <p><i className="fa-solid fa-envelope fa-fw"></i> Still no match? Ask the student to send the public link from their Certificates page.</p>
                        </div>
                    }
                    {code && verified && error==='' && <VerifyResult certificate={verified}></VerifyResult>}
                </div>
            </div>
        </section>
    )
}
