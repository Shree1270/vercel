

export const FifthSection = () => {
    return (
        <section className="flex border-t border-gallery text-balance">
            <div className="p-12 flex flex-col gap-6 border-r border-gallery  flex-2">
                <p className="text-dove-gray text-2xl text-balance leading-normal -tracking-[.96px] font-medium">
                    <strong className="text-cod-gray text-balance">Ready to deploy? {""}</strong>
                    Start building with a free account. Speak to an expert for your <span className="text-[#0068d6]">Pro</span> or <span className="text-[#7820bc]">Enterprise</span> needs.
                </p>

                <div className="flex gap-5 items-center">
                    <button className="px-4 py-3 codeShadow bg-black text-white border border-[#00000014] font-medium text-sm rounded-full cursor-pointer hover:bg-[#383838]">Start Deploying</button>
                    <button className="px-4 py-3 codeShadow bg-white text-black border border-[#00000014] font-medium text-sm rounded-full cursor-pointer hover:bg-[#f2f2f2]">Talk to an Expert</button>
                </div>
            </div>

            <div className="flex flex-col flex-1 p-12 gap-6 items-center">
                <p className="text-dove-gray text-base tracking-[-.32px] leading-normal font-medium">
                    <b className="text-cod-gray text-semibold">Explore Vercel Enterprice </b>
                    with an interactive product tour, trial, or a personalized demo.
                </p>

                <div className="flex self-start">
                    <button className="px-4 py-3 codeShadow bg-white text-black border border-[#00000014] font-medium text-sm rounded-full cursor-pointer hover:bg-[#f2f2f2]">Explore Enterprice</button>
                </div>
            </div>
        </section>
    )
}
