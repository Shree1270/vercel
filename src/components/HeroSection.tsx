

export const HeroSection = () => {
   
  return (
    

    <div className="max-w-[1080px]  relative flex flex-col justify-center mt-8 z-[999]">
        <div className="flex flex-col pt-36 gap-8 border-l border-r border-t border-gallery z-[2000]">
            <h1 className="text-5xl tracking-[-2.4px] text-cod-gray font-semibold text-center whitespace-nowrap">
                Build and deploy on the AI Cloud.
            </h1>

            <p className="text-center text-dove-gray text-[20px] text-balance">
                Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.
            </p>

            <div className="flex gap-4 justify-center">
                <button className="flex items-center bg-cod-gray text-white text-base font-medium gap-1.5 cursor-pointer py-3 px-4 rounded-full border hover:bg-[#383838] hover-border-gallery">
                    <img src="./vercel-white.svg" alt="" />
                    Start Deploying</button>
                <button className="flex items-center gap-1.5 bg-white text-cod-gray rounded-full py-3 px-8 font-medium cursor-pointer border border-[#00000014] hover:bg-[#f2f2f2]">Get a Demo</button>
            </div>
        </div>

        <div className="grid w-full h-[350px] heroGradient">
            <div className="triangleRainbow"></div>
        </div>
        <div className="absolute inset-0 bottom-64">
            <img src="./vercel-logo.svg" className="w-full h-full" />
        </div>

        <div className="h-[270px] flex justify-center items-center border border-gallery">
            <div className="flex flex-col justify-center items-center tracking-[-1.28px] font-semibold text-[32px]">
                <span className="flex items-center gap-2">
                    Develop with your farvoit tools <img src="./arrow-right.svg"/>
                </span>

                <div className="flex justify-center items-center">
                    <span className="flex items-center gap-2">Launch globally, instantly <img src="./globe-icon.svg"/></span>
                    <span className="flex items-center gap-2 pl-2">Keep pushing <img src="./fork.svg"/></span>
                </div>
            </div>
        </div>
        <div className="h-4 border-r border-l border-gallery"></div>
    </div>
  )
}
