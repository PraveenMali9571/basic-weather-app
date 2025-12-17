import React from 'react'
import { Menu } from './Menu'
import { Activity } from './Activity'
import { Chart } from './Chart'
import { Information } from './Information'

export const MainBody = () => {
    return (
        <div>
            <div id="body-part" className='flex gap-20 justify-center items-center flex-wrap '>
                <Menu />
                <div className='flex flex-col gap-5 '>
                    <Activity />
                    <Chart />
                </div>
                <Information/>
            </div>
        </div>
    )
}
