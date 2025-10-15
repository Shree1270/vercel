

export const FourthSection = () => {
    return (
        <section className="w-full  border border-gallery">
            <div className="p-12">
                <div className="flex items-center justify-center text-2xl text-balance text-cod-gray gap-2">
                    <strong>Scale your</strong>
                    <span className="w-fit bg-white text-sm border font-medium border-gallery codeShadow p-3 rounded-full cursor-pointer flex gap-2 hover:bg-[#f2f2f2]">
                    <img src="/enterprise-icon.svg" />
                    Enterprise
                    </span>

                    <strong>without compromising</strong>
                     <span className="w-fit bg-white text-sm border font-medium border-gallery codeShadow p-3 rounded-full cursor-pointer flex gap-2 hover:bg-[#f2f2f2]">
                    <img src="/security-icon.svg" />
                    Security
                    </span>

                </div>
            </div >

            <div className="h-4 border-t  border-gallery"></div>
        </section>
    )
}
