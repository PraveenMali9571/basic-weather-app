import React from 'react'
import LeftAr from "../assets/arrow-left.svg"
import RightAr from "../assets/arrow-right.svg"
import Sun from "../assets/sun.svg"
import Windy from "../assets/Windy.svg"
import Water from "../assets/water.svg"
import Theromo from "../assets/thermometer.svg"

export const Information = () => {
  return (
    <div>  
         <div className='flex flex-col gap-4  border-2 border-transparent rounded-[40px] bg-[#deac4c] py-9 px-5'>


            <div className='flex justify-between items-center gap-3'>
              <img src={LeftAr} alt="" className='w-4 cursor-pointer' />
              <div className='hover:cursor-pointer  '>
                <h4 className='font-sm text-amber-50 text-center capitalize'>sat</h4>
                <img src={Sun} alt="error" className='size-4 ' />
              </div>
              <div className='hover:cursor-pointer '>
                <h4 className='text-amber-50 text-center capitalize font-base'>sat</h4>
                <img src={Sun} alt="error" className='size-6' />
              </div>
              <div className='hover:cursor-pointer '>
                <h4 className='font-3xl text-amber-50 text-center capitalize'>sat</h4>
                <img src={Sun} alt="error" className='size-7' />
              </div>
              <div className='hover:cursor-pointer font-base'>
                <h4 className='text-amber-50 text-center capitalize font-base'>sat</h4>
                <img src={Sun} alt="error" className='size-6' />
              </div>
              <div className='hover:cursor-pointer font-sm'>
                <h4 className='text-amber-50 text-center capitalize font-sm '>sat</h4>
                <img src={Sun} alt="error" className='size-4' />
              </div>

              <img src={RightAr} alt="" className='w-4 stroke-white cursor-pointer' />
            </div>



            <div className='text-amber-50 capitalize flex flex-col  gap-2 '>
              <span className='self-center' >Time</span>
              <h3>Air conditions</h3>
              <div className='flex gap-4'>
                <img src={Theromo} alt="" />
                <div>
                  <h4 className='text-base'>Real feel</h4>
                  <span>25৹C</span>
                </div>
              </div>
              <div className='flex gap-4'>
                <img src={Windy} alt="" />
                <div>
                  <h4 className='text-base'>Real feel</h4>
                  <span>25৹C</span>
                </div>
              </div>
              <div className='flex gap-4'>
                <img src={Water} alt="" />
                <div>
                  <h4 className='text-base'>Real feel</h4>
                  <span>25৹C</span>
                </div>
              </div>
              <div className='flex gap-4'>
                <img src={Sun} alt="" />
                <div>
                  <h4 className='text-base'>Real feel</h4>
                  <span>25৹C</span>
                </div>
              </div>
            </div>
          </div>
    </div>
  )
}
