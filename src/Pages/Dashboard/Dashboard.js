import React from 'react'
import MenuIcon from '@mui/icons-material/Menu';


const Dashboard = () => {
  return (
    <div className='w-3/4 text-black p-5 relative'> 
    <div className='w-full bg-slate-900 text-white rounded-lg flex p-3 justify-between items-center'>
    <MenuIcon/>
    
        <img className='w-10 h-10 rounded-full border-2' src='https://cdn.vectorstock.com/i/1000v/76/28/unknown-person-user-icon-for-web-vector-34757628.jpg' alt='image'/>
    </div>


    <div className='mt-5 pt-3 bg-slate-100 bg-opacity-50 grid gap-5 grid-cols-3 w-full pb-5 overflow-x-auto h-[80%]'>
        <div className='w-full h-fit border-2 bg-white rounded-lg cursor-pointer'>
        <div className='h-3 rounded-t-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'> </div>
        <div>

        </div>
        </div>
    </div>
    </div>
  )
}

export default Dashboard