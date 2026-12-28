import {useEffect} from 'react'
import {useSearchParams} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../store/store.ts'
import {fetchMyCertificates} from '../store/asyncThunk/certificateThunk.ts'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {CertificateCard} from '../components/card/CertificateCard.tsx'
import {Pagination} from '../components/common/Pagination.tsx'
import {Loader} from '../components/common/Loader.tsx'
import {ErrorState} from '../components/common/ErrorState.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'
import certificatePhoto from '../assets/images/student-certificate.jpg'

const PAGE_SIZE = 20;

export function Certificates(){
    usePageTitle('Certificates');
    const dispatch = useDispatch<AppDispatch>();
    const [searchParams , setSearchParams] = useSearchParams();
    const token = useSelector((state:RootState)=>state.auth.accessToken) ?? '';
    const {items , total , loading , error} = useSelector((state:RootState)=>state.certificate);
    const page = Math.max(1 , Number(searchParams.get('page')) || 1);
    const query = {skip:(page - 1) * PAGE_SIZE , limit:PAGE_SIZE , token};

    useEffect(()=>{
        const request = dispatch(fetchMyCertificates(query));
        return ()=>{
            request.abort();
        };
    },[page , token])

    return(
        <section id="certificates" className="flex flex-col gap-[24px]">
            <h1>Certificates</h1>
            {loading && <Loader kind="rows" count={3}></Loader>}
            {!loading && error!=='' && <ErrorState message={error} onRetry={()=>dispatch(fetchMyCertificates(query))}></ErrorState>}
            {!loading && error==='' && items.length===0 &&
                <div className="flex max-md:flex-col justify-between items-center gap-[24px]">
                    <img src={certificatePhoto} alt="A student with a certificate" className="w-[48%] max-md:w-[100%] photo aspect-video"></img>
                    <div className="w-[46%] max-md:w-[100%] flex flex-col items-start gap-[14px]"><h2>Finish a Course to Get Your First Certificate</h2><p>It comes as a PDF with a code. Anyone can check the code on this site.</p><LinkButton to="/my-courses" label="Go to my courses"></LinkButton></div>
                </div>
            }
            {!loading && error==='' && items.length > 0 && <div className="flex flex-col gap-[16px]">{items.map((item)=><CertificateCard key={item.id} certificate={item} isOpen={searchParams.get('open')===item.id}></CertificateCard>)}</div>}
            {!loading && error==='' && <Pagination currentPage={page} pageSize={PAGE_SIZE} total={total} onPage={(next)=>setSearchParams({page:String(next)})}></Pagination>}
        </section>
    )
}
