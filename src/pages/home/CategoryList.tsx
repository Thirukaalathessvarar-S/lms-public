import {appLink} from '../../utils/links.ts'
import {useDispatch , useSelector} from 'react-redux'
import type {AppDispatch , RootState} from '../../store/store.ts'
import {fetchCategories} from '../../store/asyncThunk/publicThunk.ts'
import {categoryIcon} from '../../constants/categoryIcons.ts'
import {countWord} from '../../utils/format.ts'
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
                        <a key={category.name} href={appLink(`/courses?category=${encodeURIComponent(category.name)}`)} className="topic-card">
                            <span className="topic-picture">
                                {category.coverUrl ?
                                    <img src={category.coverUrl} alt={category.name} className="topic-cover"></img>
                                    : <i className={`${categoryIcon(category.name)} topic-icon`}></i>
                                }
                            </span>
                            <span className="card-title capitalize">{category.name}</span>
                            <span className="small-text">{countWord(category.courseCount , 'course')} <i className="fa-solid fa-arrow-right"></i></span>
                        </a>
                    ))}
                </div>
                {categories.length > SHOWN && <div className="flex justify-center mt-[32px]"><LinkButton to={appLink('/courses')} label="All courses" isOutside={true}></LinkButton></div>}
            </div>
        </section>
    )
}
