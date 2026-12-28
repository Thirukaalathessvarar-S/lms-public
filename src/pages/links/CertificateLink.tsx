import {Navigate , useParams} from 'react-router'

export function CertificateLink(){
    const {id} = useParams();

    return <Navigate to={`/certificates?open=${id}`} replace={true}></Navigate>
}
