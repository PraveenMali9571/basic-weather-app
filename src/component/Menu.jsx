import React from 'react'
import Logo from "../assets/phto.png";
import SvgBody1 from "../assets/download.svg";
import Explore from "../assets/explore.svg";
import Setting from "../assets/menu-icon-setting.svg";

export const Menu = () => {
    return (
        // <div> 
             <div className='flex flex-col gap-3 border-3 border-transparent bg-[#deac4c] p-5  rounded-[40px]  text-amber-50 capitalize text-center'>

            <div className='rounded-full border-transparent border-3 mb-9'>
                <img src={Logo} className='size-13 rounded-full object-cover justify-self-center' alt="error" />
            </div>

            <div >
                <img src={SvgBody1} alt="error" className=' size-9 justify-self-center mb-2 ' />
                <h5 className=''>weather</h5>
            </div>

            <div >
                <img src={Explore} alt="error" className='size-7 justify-self-center mb-2 ' />
                <h5 className=''>explore</h5>
            </div>

            <div >
                <img src={Location} alt="error" className='size-7  justify-self-center mb-2' />
                <h5 className=' '>cities</h5>
            </div>

            <div >
                <img src={Setting} alt="error" className='size-7 justify-self-center mb-2 ' />
                <h5 className=' '>setting</h5>
            </div>

            </div>
        // </div>
    )
}
