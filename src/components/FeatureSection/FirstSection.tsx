

export const FirstSection = () => {
    return (
        <section className="w-full flex pt-5">
            <div className="flex flex-col gap-12 border-r border-gallery  flex-1 p-12">
                <div className="flex gap-4 flex-col ">
                    <div className="flex items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height={16}
                            width={16}
                            aria-hidden="true"
                            className="text-dove-gray"
                        >
                            <use href="/terminal.svg#terminal"></use>
                        </svg>
                        <h2 className="text-cod-gray text-base">Git-connected deployes</h2>
                    </div>

                    <div className="text-dove-gray text-2xl font-medium leading-8 tracking-[-.96px]">
                        <strong className="text-cod-gray font-semibold"> From localhost to https, in seconds.</strong>
                        <p>Deploy from Git-or your CLI.</p>
                    </div>
                </div>
                <div className="w-full select-none flex flex-col">
                    <div className="border border-[#00000014] p-3 rounded-xl max-w-[340px]">
                        <div className="flex gap-1.5 mb-3">
                            <div className="bg-[#00000014] h-2 w-2 rounded-full"></div>
                            <div className="bg-[#00000014] h-2 w-2 rounded-full"></div>
                            <div className="bg-[#00000014] h-2 w-2 rounded-full"></div>
                        </div>
                    <div className="flex flex-col gap-1">
                        <div className="codeline"> ~ vercel-site/ </div>

                    </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
