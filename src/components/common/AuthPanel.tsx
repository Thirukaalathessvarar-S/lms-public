import type {AuthPanelProps} from '../../interfaces/types.ts'

export function AuthPanel({title , text , image , alt , children} : AuthPanelProps){
    return(
        <section className="page">
            <div className="container flex justify-between items-center">
                <div data-aos="fade-right" data-aos-once={true} data-aos-duration={1300} className="w-[46%] flex flex-col max-lg:hidden auth-photo">
                    <img src={image} alt={alt}></img>
                    <div className="py-[28px] px-[32px] flex flex-col gap-[8px]">
                        <h2 className="on-dark-title">{title}</h2>
                        <p>{text}</p>
                    </div>
                </div>
                <div className="w-[44%] max-lg:w-[70%] max-md:w-[100%] max-lg:mx-auto flex flex-col gap-[20px]">{children}</div>
            </div>
        </section>
    )
}
