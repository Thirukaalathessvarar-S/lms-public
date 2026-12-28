import {useNavigate} from 'react-router'
import usePageTitle from '../hooks/UsePageTitle.ts'
import {SearchBox} from '../components/common/SearchBox.tsx'
import {LinkButton} from '../components/common/LinkButton.tsx'

export function NotFound(){
    usePageTitle('Page not found');
    const navigate = useNavigate();

    return(
        <section id="not-found" className="section">
            <div className="container flex flex-col items-center gap-[20px] text-center">
                <i className="fa-solid fa-map-location-dot teak-icon cover-icon"></i>
                <h1>This Page Does Not Exist</h1>
                <p>The link may be old. Search for a course or go back home.</p>
                <div className="w-[50%] max-lg:w-[80%] max-sm:w-[100%]"><SearchBox name="missingSearch" placeholder="Search courses" onSearch={(text)=>navigate(`/courses?search=${encodeURIComponent(text)}`)}></SearchBox></div>
                <div className="flex flex-wrap justify-center gap-[12px]"><LinkButton to="/courses" label="Browse courses"></LinkButton><LinkButton to="/" label="Home" variant="btn-quiet"></LinkButton></div>
            </div>
        </section>
    )
}
