

export const SecondSection = () => {
  return (
    <section className="w-full bg-white">
        <div className="p-12 flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height={16}
                            width={16}
                            aria-hidden="true"
                            className="text-dove-gray"
                        >
                            <use href="/analytics.svg#analytics"></use>
                        </svg>
                        <h2 className="text-dove-gray text-base">Observability</h2>
            </div>
            <div className="text-dove-gray text-2xl leading-8 tracking-[.96px] font-medium text-balance">
                <strong className="text-cod-gray font-semibold">Route-aware Observability.</strong>
                <p>
                    Monitor and analyse the performance <span className="block"></span> and traffic of your project.
                </p>
            </div>

            <div>
                <img width="982" height="345" src="/analytics-large-light.avif"   />
            </div>
        </div>
    </section>
  )
}
