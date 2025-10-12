import TriangleIcon from "../Icon/TriangleIcon"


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
                            <div className="codeline">
                                <span>~ vercel-site/ </span> git push
                            </div>
                            <div className="codeline">Enumerating objects: 1, done.</div>
                            <div className="codeline">Counting objects: 100% (1/1), done.</div>
                            <div className="codeline">Writing objects: 100% (1/1), 72 bytes, done.</div>
                            <div className="codeline">Total 1 (delta 0), reused 0 (delta 0).</div>
                            <div className="codeline">To github.com:vercel/vercel-site.git</div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl h-[180px] -mt[29px] pt-2 overflow-hidden p-3 self-end z-10 relative -top-[30px]">
                        <div className="flex items-center mb-3 relative">
                            <div className="flex gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-[#fc0135]"></div>
                                <div className="w-2 h-2 rounded-full bg-[#48aeff]"></div>
                                <div className="w-2 h-2 rounded-full bg-[#00e3c4]"></div>
                            </div>

                            <div className="flex items-center gap-1 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                <img src="./lock.svg" alt="lock" />
                                <div className="text-[#666666] text-[.75rem]">vercel.com</div>
                            </div>
                        </div>

                        <div className="relative">
                            <span className="textShadow absolute top-[16%] left-[5%] text-4xl font-semibold leading-[.83] -tracking-[0.075em] text-white">
                                What will you ship?
                            </span>
                            <TriangleIcon />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-6 p-12">
                <div className="flex flex-col self-start gap-4">
                    <div className="flex items-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height={16}
                            width={16}
                            aria-hidden="true"
                            className="text-dove-gray"
                        >
                            <use href="/message.svg#message"></use>
                        </svg>
                        <h2 className="text-dove-gray text-base">Collaborative Pre-production</h2>
                    </div>

                    <div className="text-dove-gray text-2xl leading-8 tracking-[-.96px] text-balance">
                        <strong className="text-cod-gray font-semibold">Every developer is remarkable.</strong>
                        <p className="inline pl-1">Chat with your team on real, produnction-grade UI, not just design.</p>
                    </div>
                </div>

                <div className="">
                    <div className="leading-5 text-sm w-[205px]  p-2 rounded-xl text-cod-gray bg-white border border-gallery codeShadow">
                        Swapped out the <button className="bg-[#00000014] text-[13px] cursor-pointer rounded-sm pl-0.5 pr-0.5">button</button> for some varients we need.
                    </div>
                </div>

                <div className="ml-auto relative">
                    <div className="codeShadow p-3 leading-5 text-sm rounded-xl bg-clip-padding text-cod-gray bg-white border border-[#00000014]">
                        <div className="absolute -left-9 top-0">
                            <div className="cursorDropShadow">
                                <img src="./cursor-blue.svg" />
                            </div>
                            <div className="bg-[#48aeff] h-5 text-[#fafafa] rounded-md items-center pr-1 pl-1 text-[11px] font-medium leading-4 flex absolute top-4 right-4">
                                Pranathi
                            </div>
                        </div>
                        How about this insted?
                    </div>
                </div>

                <div className="w-fit relative">
                    <div className="codeShadow  p-3 rounded-xl text-sm leading-5 bg-clip-padding text-cod-gray bg-white border border-[#00000014]">
                        I like it. Does this work with<span className="block"></span> the brand tweaks <strong className="text-sm ">@mamuso?</strong>
                        <div className="absolute -right-12 bottom-4">
                            <div className="cursorDropShadow">
                                <img src="./cursor-red.svg" />
                            </div>
                            <div className="bg-[#fc0135] h-5 text-[#fafafa] rounded-md items-center pr-1 pl-1 text-[11px] font-medium leading-4 flex absolute top-4 left-4">
                                Rauno
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-fit ml-auto relative">
                    <div className="codeShadow p-3 rounded-xl leading-5 text-sm text-cod-gray bg-white border border-[#00000014]">
                        This looks greate! 

                    </div>
                    <div className="absolute -right-8 bottom-0">
                    <img src="./cursor-aqua.svg" />
                    </div>
                </div>
            </div>
        </section>
    )
}
