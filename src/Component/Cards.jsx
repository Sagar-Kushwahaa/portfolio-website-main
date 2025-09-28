import React from 'react'
import GithHub from '../assets/GithHub.png'

const Cards = ({ item }) => {
    return (
        <div className='border border-red-500 dark:border-red-400 rounded-lg w-full max-w-sm bg-white dark:bg-gray-800 hover:scale-105 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl h-full flex flex-col'>
            <div className='overflow-hidden rounded-t-lg'>
                <img src={item.image} alt={item.title} className='w-full h-48 object-cover hover:scale-110 transition-transform duration-300' />
            </div>
            <div className='p-4 flex flex-col flex-grow'>
                <h1 className='font-semibold text-xl mb-2 text-gray-800 dark:text-white'>{item.title}</h1>
                <p className='text-gray-600 dark:text-gray-300 mb-4 flex-grow leading-relaxed'>{item.desc}</p>
                <div className='flex flex-col sm:flex-row gap-3 mt-auto'>
                    <button className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors duration-200 flex-1'>
                        <a href={item.live} target='_blank' rel='noopener noreferrer' className='block w-full'>Live Preview</a>
                    </button>
                    <button className='bg-black hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors duration-200 flex-1'>
                        <a href={item.github} target='_blank' rel='noopener noreferrer' className='flex items-center justify-center gap-2 w-full'>
                            <img src={GithHub} alt="GitHub" className='w-5 h-5'/>
                            <span>GitHub</span>
                        </a>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cards

