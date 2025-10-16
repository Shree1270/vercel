import { companies, products, resources, socials } from "../constants"

export const Footer = () => {
  return (
    <div className="max-w-[1080px] w-full grid grid-cols-[repeat(4,_1fr)_80px] pr-8 pl-8 pb-[90px]">
        <div>
            <h2 className="text-cod-grey text-sm pb-3 font-semibold">Products</h2>
            <ul>
                {products.map((product)=>(
                    <li key={product}
                    className="text-dove-gray text-sm mt-3 leading-normal tracking-[-.32px] flex gap-2"
                    >
                        {product}
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <h2 className="text-cod-grey text-sm pb-3 font-semibold">Resources</h2>
            <ul>
                {resources.map((resource)=>(
                    <li key={resource}
                    className="text-dove-gray text-sm mt-3 leading-normal tracking-[-.32px] flex gap-2"
                    >
                        {resource}
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <h2 className="text-cod-grey text-sm pb-3 font-semibold">Company</h2>
            <ul>
                {companies.map((company)=>(
                    <li key={company}
                    className="text-dove-gray text-sm mt-3 leading-normal tracking-[-.32px] flex gap-2"
                    >
                        {company}
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <h2 className="text-cod-grey text-sm pb-3 font-semibold">Social</h2>
            <ul>
                {socials.map((Social, index)=>(
                    <li key={index}
                    className="text-dove-gray text-sm mt-3 leading-normal tracking-[-.32px] flex gap-2"
                    >
                        <img src={Social.icon} alt="" />
                        {Social.label}
                    </li>
                ))}
            </ul>
        </div>

        <div className="relative left-20 top-3">
            <img src="/vercel.svg" alt="" />
        </div>
    </div>
  )
}
