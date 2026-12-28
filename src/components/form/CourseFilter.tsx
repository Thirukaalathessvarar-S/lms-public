import {useSearchParams} from 'react-router'
import {useSelector} from 'react-redux'
import type {RootState} from '../../store/store.ts'
import {levelOptions , priceOptions , sortOptions} from '../../constants/menuProps.ts'
import {SearchBox} from '../common/SearchBox.tsx'
import {SearchSelect} from '../common/SearchSelect.tsx'
import {Select} from '../common/Select.tsx'
import {Button} from '../common/Button.tsx'

const LONG_LIST = 15;

export function CourseFilter(){
    const [searchParams , setSearchParams] = useSearchParams();
    const categories = useSelector((state:RootState)=>state.public.categories);
    const search = searchParams.get('search') ?? '';
    const category = searchParams.get('category') ?? '';
    const level = searchParams.get('level') ?? '';
    const isFree = searchParams.get('isFree') ?? '';
    const sort = searchParams.get('sort') ?? 'newest';
    const categoryOptions = categories.map((item)=>({value:item , label:item}));

    const chips = [
        {name:'search' , label:search && `"${search}"`},
        {name:'category' , label:category},
        {name:'level' , label:levelOptions.find((option)=>option.value===level)?.label ?? ''},
        {name:'isFree' , label:priceOptions.find((option)=>option.value===isFree)?.label ?? ''}
    ].filter((chip)=>chip.label!=='');

    // a new filter starts on the first page again
    function handleFilter(name:string , value:string){
        const params = new URLSearchParams(searchParams);
        params.delete('page');
        if(value===''){
            params.delete(name);
        }
        else{
            params.set(name , value);
        }
        setSearchParams(params);
    }

    return(
        <div className="flex flex-col gap-[16px]">
            <div className="fact-panel">
                <SearchBox name="search" placeholder="Search by title or topic" defaultValue={search} onSearch={(text)=>handleFilter('search' , text)}></SearchBox>
                <div className="flex flex-wrap justify-between gap-y-[12px]">
                    <div key={`category-${category}-${categories.length}`} className="w-[24%] max-md:w-[48%]">
                        {categories.length > LONG_LIST ?
                            <SearchSelect label="Category" name="category" options={categoryOptions} defaultValue={category} placeholder="All" onChange={(value)=>handleFilter('category' , value)}></SearchSelect>
                            : <Select label="Category" name="category" options={categoryOptions} defaultValue={category} placeholder="All" isAnyAllowed={true} onChange={(value)=>handleFilter('category' , value)}></Select>
                        }
                    </div>
                    <div key={`level-${level}`} className="w-[24%] max-md:w-[48%]"><Select label="Level" name="level" options={levelOptions} defaultValue={level} placeholder="All" isAnyAllowed={true} onChange={(value)=>handleFilter('level' , value)}></Select></div>
                    <div key={`price-${isFree}`} className="w-[24%] max-md:w-[48%]"><Select label="Price" name="isFree" options={priceOptions} defaultValue={isFree} placeholder="All" isAnyAllowed={true} onChange={(value)=>handleFilter('isFree' , value)}></Select></div>
                    <div key={`sort-${sort}`} className="w-[24%] max-md:w-[48%]"><Select label="Sort by" name="sort" options={sortOptions} defaultValue={sort} onChange={(value)=>handleFilter('sort' , value)}></Select></div>
                </div>
            </div>
            {chips.length > 0 &&
                <div className="flex flex-wrap items-center gap-[8px]">
                    {chips.map((chip)=><Button key={chip.name} label={chip.label} icon="fa-solid fa-xmark" title={`Remove ${chip.label}`} variant="chip" onClick={()=>handleFilter(chip.name , '')}></Button>)}
                    <Button label="Clear filters" variant="btn-text" onClick={()=>setSearchParams({})}></Button>
                </div>
            }
        </div>
    )
}
