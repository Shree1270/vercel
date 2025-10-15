

export const FifthSection = () => {
  return (
    <section className="w-full flex pt-5">
        <div className="p-12 flex flex-col gap-12 ">
            <div className="text-dove-gray text-2xl text-balance leading-8 -tracking-[.96px] font-medium">
                <strong className="text-cod-gray text-balance">Ready to deploy? {""}</strong>
                 Start building with a free account. Speak to an expert for your <span className="text-[#0068d6]">Pro</span> or <span className="text-[#7820bc]">Enterprise</span> needs.
            </div>

            <div className="flex gap-5 items-center">
                <button className="px-4 py-3 codeShadow bg-black text-white border border-[#00000014] font-medium text-sm rounded-full cursor-pointer hover:bg-[#383838]">Start Deploying</button>
                <button className="px-4 py-3 codeShadow bg-white text-black border border-[#00000014] font-medium text-sm rounded-full cursor-pointer hover:bg-[#f2f2f2]">Talk to an Expert</button>
            </div>
        </div>

        {/* <div className=" relative border-l border-gallery right-[300px]">
            <div className="">
            <div className="flex text-dove-gray text-balance text-sm leading-5 -tracking-[.96px] font-medium absolute left-9 top-10">
                <strong className="text-cod-gray text-balance ">Explore Vercel Enterprise </strong>
                <p>with an interactive product tour, trial, or a personalized demo.</p>
            </div>
            </div>
        </div> */}
    </section>
  )
}
