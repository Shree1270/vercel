import { navbarItems, vercelIconLink } from "../constants"


export const NavBar = () => {
  return (
    <nav className="flex justify-between items-center px-9 pt-4 w-full ">
        <div className="flex gap-8">
            <img src={vercelIconLink} alt="vercel-icon" width={90} height={18} />
            <ul className="flex">
                {navbarItems.map((items, index)=>(
                    <li key={index} className="text-dove-gray text-sm px-3 py-2 cursor-pointer transition duration-200 ease-in hover:text-cod-gray hover:bg-gallery rounded-[9999px]">
                        {items}
                    </li>
                ))}
            </ul>
        </div>

        <div className="flex gap-3">
            <button className="btn">Log In</button>
            <button className="btn">Contacts</button>
            <button className="py-1.5 px-3 bg-black text-white border border-[#00000014] font-medium text-sm rounded-md cursor-pointer hover:bg-[#383838]">Sign Up</button>
        </div>
    </nav>
  )
}
