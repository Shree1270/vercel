

export const ThirdSection = () => {
  return (
    <section className="w-full flex">
      <div className="p-12 flex flex-col gap-4 flex-1 border-r border-gallery">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height={16}
            width={16}
            aria-hidden="true"
            className="text-dove-gray"
          >
            <use href="/golden-gate.svg#golden-gate"></use>
          </svg>
          <h2 className="text-dove-gray text-balance">
            Vercel AI Gateway</h2>
        </div>

        <div className="text-dove-gray text-balance text-2xl leading-8 tracking-[.96px] font-medium">
          <strong className="text-cod-gray font-semibold">Deploy AI in seconds.</strong>
          <p className="inline"> Access all <span className="block"></span> major models through a single, unified <span className="inline"></span> interface and shared AI credit wallet.</p>
        </div>

        <div >
          <img alt="" src="https://assets.vercel.com/image/upload/v1750698907/front/ai-gateway/ai-gateway-full-light.svg" className=" relative top-6 height: 100%; width: 100%; inset-0  transparent" />
        </div>

      </div>

      <div className="p-12 flex flex-col gap-4 flex-1">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height={16}
            width={16}
            aria-hidden="true"
            className="text-dove-gray"
          >
            <use href="/clock-rewind.svg#clock-rewind"></use>
          </svg>
          <h2 className="text-dove-gray text-balance">
            Instant Rollbacks</h2>
        </div>

        <div className="text-dove-gray text-2xl text-balance leading-8 tracking-[.96px] font-medium mb-5">
          <strong className="text-cod-gray">Go ahead, deploy on Friday. </strong>
          <p className="inline">Safely <span className="block"></span> manage releases with automated <span className="block"></span> deployments and instant rollbacks.</p>
        </div>

        <div className="bg-white flex justify-between w-fit gap-6 rollbacksShadow border border-[#00000014] rounded-xl p-3">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <span className="text-dove-gray text-sm leading-5">
                vercel-site/
                <strong className="text-cod-gray">jvjb4ynna</strong>
              </span>
              <span className="text-dove-gray text-sm leading-4">1d ago</span>
            </div>
            <div className="flex items-center gap-2">
              <img src="/view.svg" />
              <span className="text-cod-gray text-[13px] leading-3.5">
                ba5f55f
              </span>
              <span className="text-cod-gray text-sm leading-5">
                Update bento box design
              </span>
            </div>
          </div>
          <div className="flex items-center relative">
            <img src="/ring-blue.svg"  />
            <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">90</p>
          </div>
        </div>

        <div className="relative flex justify-center mt-2 -top-5">
          <img src="/curve-line.svg" />
          <div className="bg-white w-[30px] h-[30px] rounded-full lineShadow absolute top-1/2 left-1/2 center flex justify-center items-center">
            <img src="/history-icon.svg" />
          </div>
        </div>

        <div className="bg-white flex justify-between w-fit gap-6 rollbacksShadow border border-dashed border-dove-gray rounded-xl p-3 relative -top-[37px] left-[112px]">
          <div className="flex flex-col gap-1">
            <div className="flex justify-between">
              <span className="text-dove-gray text-sm leading-5">
                vercel-site/
                <strong className="text-cod-gray">gigj178pv</strong>
              </span>
              <span className="text-dove-gray text-sm leading-4">10m ago</span>
            </div>
            <div className="flex items-center gap-2">
              <img src="/view.svg" />
              <span className="text-cod-gray text-[13px] leading-3.5">
                bx012mm
              </span>
              <span className="text-cod-gray text-sm leading-5">
                Fix ESLint error on query
              </span>
            </div>
          </div>
          <div className="flex items-center relative">
            <img src="/ring-red.svg"  />
            <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">55</p>
          </div>
        </div>

      </div>
    </section>
  )
}
