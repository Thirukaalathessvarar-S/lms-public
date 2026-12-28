import type {FeatureCardProps} from '../../interfaces/types.ts'

export function FeatureCard({item , step , aos} : FeatureCardProps){
    return(
        <div data-aos={aos} data-aos-offset={100} data-aos-duration={1000} data-aos-once={true} className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[12px]">
                <i className={`${item.icon} fa-fw shrink-0 feature-icon`}></i>
                <p className="card-title">{step && `${step}. `}{item.title}</p>
            </div>
            <p>{item.text}</p>
        </div>
    )
}
