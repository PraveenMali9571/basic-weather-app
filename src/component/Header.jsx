import React from 'react'
import Location from "../assets/menu-icon-location.svg"

export const Header = () => {
  return (
    <div>
         <div id="header" className='flex ml-32 mr-40 justify-between  items-center '>      
                  
                    {/* sub section 1 */}
                  <div id="head-sec1" className='flex flex-col gap-5 '>
              
                    <div className='flex flex-col'>
        
                      <div className='flex flex-row gap-2 items-center '>
                        <img src={Location} alt="error" className='size-5' />
                        <h2 id="loc-name" className='text-amber-50 capitalize text-lg font-semibold'>udaipur </h2>
                        <svg fill="#ffffff" viewBox="0 0 56 50" xmlns="http://www.w3.org/2000/svg" className='size-5'> <g id="SVGRepo_bgCarrier" stroke-width="0"></g> <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M 13.8320 43.5625 C 14.4883 43.5625 14.9336 43.3516 15.4258 43.1172 L 41.7695 31.2813 C 43.1055 30.6484 44.1602 29.6172 44.1602 28.1172 C 44.1602 26.6406 43.1289 25.5625 41.7461 24.9532 L 15.4258 12.8359 C 14.9570 12.6016 14.5351 12.4375 13.9258 12.4375 C 12.7070 12.4375 11.8398 13.2813 11.8398 14.5235 C 11.8398 15.6016 12.4023 16.2110 13.3867 16.6797 L 38.6055 27.8125 L 38.6055 28.0703 L 13.3867 39.2969 C 12.4023 39.7656 11.8398 40.3750 11.8398 41.4531 C 11.8398 42.7422 12.6836 43.5625 13.8320 43.5625 Z"></path></g></svg>
                      </div>
        
                      <h3 id="weather-name" className='text-amber-50 capitalize text-4xl font-semibold'> Sunny</h3>
        
                    </div>
        
                    {/* sub section 2 */}
                    <div id="" className='mt-5 self-center '>
                      <h1 className='uppercase font-medium  text-amber-50  text-5xl '>26৹C</h1>
                      <span className='capitalize font-semibold text-amber-50 text-base'> Monday, Dec 8, 2025 </span>
                    </div>
        
                  </div>
        
        
        
                  {/* section2 */}
                  <div id="head-sec2" className=''>
                  
                    <div id="head-weather-img">
                      
                      <svg fill="#ffffff" className='size-50' version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 612.00 612.00" xml:space="preserve" transform="matrix(-1, 0, 0, 1, 0, 0)rotate(0)" stroke="#ffffff" stroke-width="0.0061200000000000004"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M513.6,300.9c7.4-12.7,12.4-27,14.3-42.4c7.4-60.8-36-116.3-96.7-123.7c-4.5-0.6-9.1-0.8-13.6-0.8 c-42.5,0-80,24.2-98.6,60.2c-21.5-15.2-47.7-24.1-76-24.1c-71.6,0-129.8,56.8-132.2,127.8C47.9,308.2,0,362.7,0,428.5 c0,73.1,59.2,132.4,132.3,132.4h345.9c73.1,0,132.4-59.3,132.4-132.4C610.6,367.6,569.5,316.5,513.6,300.9z M417.6,170.2 c3,0,6.1,0.2,9.2,0.6c41,5,70.2,42.4,65.2,83.3c-1.7,13.7-7,26.2-14.9,36.5c-20.5-46.5-67-79-121.1-79c-1.8,0-3.5,0.1-5.3,0.2 C363,186.9,388.6,170.2,417.6,170.2z"></path> <path d="M567.5,121.3l-38.7,36.1l-16-17.2l38.6-36.1L567.5,121.3z M610.7,223.1l-52.8,2.8l1.3,23.5l52.8-2.8L610.7,223.1z M302.1,88.9l28.8,44.4l19.7-12.9l-28.8-44.3L302.1,88.9z M423.1,103.6l23.3,2.8l6.4-52.5l-23.3-2.8L423.1,103.6z"></path> </g> </g></svg>
        
                    </div>
                 
                  </div>
        
                </div>
        
    </div>
  )
}
