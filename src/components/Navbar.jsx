import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-indigo-600 flex justify-between px-12 py-4'>
        <h1 className='font-bold text-2xl'>iTask</h1>
        <ul className='flex decoration-none gap-5'>
            <li className='cursor-pointer hover:font-bold text-xl'>Home</li>
            <li className='cursor-pointer hover:font-bold text-xl'>Your Tasks</li>
        </ul>

    </nav>
  )
}

export default Navbar
