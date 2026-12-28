import {Link} from 'react-router'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchCategories} from '../../store/asyncThunk/publicThunk.ts'
import {categoryIcon} from '../../constants/categoryIcons.ts'
import {SectionHead} from '../../components/common/SectionHead.tsx'
import {ErrorState} from '../../components/common/ErrorState.tsx'
import {LinkButton} from '../../components/common/LinkButton.tsx'

const SHOWN = 8;

export function CategoryList(){
    const dispatch = useDispatch<AppDispatch>();
    const {categories , categoryError} = useSelector((state:RootState)=>state.public);

    if(categories.length===0 && categoryError===''){
        return null;
    }
    return(
        <section id="categories" className="section section-first">
            <div className="container">
                <SectionHead eyebrow="Categories" title="Pick a Topic"></SectionHead>
                {categoryError!=='' && <ErrorState message={categoryError} onRetry={()=>dispatch(fetchCategories())}></ErrorState>}
                <div data-aos="fade-right" data-aos-once={true} data-aos-offset={100} data-aos-duration={1300} className="showcase-row">
                    {categories.slice(0 , SHOWN).map((category)=>(
                        <Link key={category} to={`/courses?category=${encodeURIComponent(category)}`} className="topic-card">
                            <span className="icon-box"><i className={categoryIcon(category)}></i></span>
                            <span className="card-title capitalize">{category}</span>
                            <span className="small-text">View courses</span>
                        </Link>
                    ))}
                </div>
                {categories.length > SHOWN && <div className="flex justify-center mt-[32px]"><LinkButton to="/courses" label="All courses"></LinkButton></div>}
            </div>
        </section>
    )
}
