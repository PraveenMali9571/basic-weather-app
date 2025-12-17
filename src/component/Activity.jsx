import React from 'react'
import Heart from "../assets/heart.svg";
import MenuCenterImg from "../assets/beach.jpg";

export const Activity = () => {
  return (
    <div>
       
                {/* box1 */}
                <div className='flex flex-col gap-6 border-2 border-transparent bg-[#deac4c]  rounded-[40px] p-9'>
            
                  <div className='flex justify-start gap-2 ml-3'>
                    <img src={Heart} alt="error" className='size-6' />
                    <span className='  text-amber-50 capitalize text-xl tracking-tight font-semibold'>activities In our area</span>
                  </div>
    
                  <div className='flex justify-center gap-4 mx-3'>
    
                    <div className='flex flex-col justify-center items-center gap-3'>
                      <img src={MenuCenterImg} alt="" className='w-35 h-25 rounded-lg object-cover' />
                      <span className='  font-semibold capitalize '>2 Km away</span>
                    </div>
    
                    <div className='flex flex-col justify-center items-center gap-3'>
                      <img src={MenuCenterImg} alt="" className='w-35 h-25 rounded-lg object-cover' />
                      <span className='  font-semibold capitalize '>2 Km away</span>
                    </div>
    
                    <div className='flex flex-col justify-center items-center gap-3'>
                      <img src={MenuCenterImg} alt="" className='w-35 h-25 rounded-lg object-cover' />
                      <span className='  font-semibold capitalize '>2 Km away</span>
                    </div>
    
                    <div className='flex flex-col justify-center items-center gap-3'>
                      <img src={MenuCenterImg} alt="" className='w-35 h-25 rounded-lg object-cover' />
                      <span className='  font-semibold capitalize '>2 Km away</span>
                    </div>
    
                  </div>
    
                </div>
    

        
     </div>
  )
}
