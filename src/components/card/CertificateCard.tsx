import {useEffect , useRef} from 'react'
import {CertificateDownload} from '../button/CertificateDownload.tsx'
import {formatDate} from '../../utils/format.ts'
import {StatusBadge} from '../common/StatusBadge.tsx'
import {CopyButton} from '../button/CopyButton.tsx'
import {LinkButton} from '../common/LinkButton.tsx'
import type {CertificateCardProps} from '../../interfaces/types.ts'

// one card : the course and its state on top , the code in the middle , the actions at the end
export function CertificateCard({certificate , isOpen} : CertificateCardProps){
    const cardRef = useRef<HTMLDivElement | null>(null);

    // a link from an email shows its certificate at once
    useEffect(()=>{
        if(isOpen){
            cardRef.current?.scrollIntoView({block:'center'});
        }
    },[isOpen])

    return(
        <div ref={cardRef} className="fact-panel">
            <div className="flex flex-wrap justify-between items-center gap-[12px]">
                <div className="flex items-center gap-[14px]"><span className="icon-box"><i className="fa-solid fa-award"></i></span><div><p className="card-title">{certificate.courseTitle}</p><p className="small-text">{certificate.teacherName}, {formatDate(certificate.issuedAt)}</p></div></div>
                <StatusBadge status={certificate.revokedAt ? 'revoked' : 'valid'}></StatusBadge>
            </div>
            {certificate.revokedAt && <p>Taken back on {formatDate(certificate.revokedAt)}{certificate.revokeReason && `: ${certificate.revokeReason}`}</p>}
            <div>
                <p className="label">Certificate code</p>
                <div className="flex items-center gap-[8px]"><span className="small-text wrap-anywhere">{certificate.certificateCode}</span><CopyButton text={certificate.certificateCode} title="Copy the code"></CopyButton></div>
            </div>
            <div className="flex flex-wrap justify-end items-center gap-[16px]">
                <LinkButton to={`/verify/${certificate.certificateCode}`} label="Public page" variant="btn-quiet btn-small"></LinkButton>
                {!certificate.revokedAt && <CertificateDownload certificate={certificate}></CertificateDownload>}
            </div>
        </div>
    )
}
