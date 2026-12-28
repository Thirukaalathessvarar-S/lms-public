import {benefitItems} from '../../constants/menuProps.ts'

export function BenefitBand(){
    return(
        <section id="benefits" className="dark-band on-dark">
            <div data-aos="fade-right" data-aos-once={true} data-aos-duration={1300} className="container flex flex-wrap justify-between gap-y-[24px] py-[32px]">
                {benefitItems.map((item)=>(
                    <div key={item.title} className="w-[23%] max-lg:w-[48%] max-sm:w-[100%] flex items-start gap-[14px]">
                        <i className={`${item.icon} fa-fw text-[length:var(--stat-size)] leading-[calc(var(--stat-size)+4px)]`}></i>
                        <div><p className="card-title on-dark-title">{item.title}</p><p className="small-text on-dark-title">{item.text}</p></div>
                    </div>
                ))}
            </div>
        </section>
    )
}
