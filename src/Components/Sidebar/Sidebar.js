import React,{useState,useEffect} from 'react'
import HomeIcon from '@mui/icons-material/Home';
import GroupIcon from '@mui/icons-material/Group';
import LogoutIcon from '@mui/icons-material/Logout';
const Sidebar = () => {

    const [greeting,setgreeting]=useState("");

    const greetingMessage=()=>{
        const currenthour=new Date().getHours();
        if(currenthour<12){
            setgreeting("Good Morning 🌞")
        } else if(currenthour<18){
            setgreeting("Good Afternoon ☀️")
        } else if(currenthour<21){
            setgreeting("Good Evening 🌕")
        } else{
            setgreeting("Good Night 🌜")
        }
}
useEffect(()=>{
    greetingMessage()
},[])

  return (
    <div className='w-1/4 h-[100vh] border-2 bg-black text-white p-5 font-extralight'>
        <div className='text-center  text-3xl  '>
        Fitness Center
        </div>
        <div className='flex gap-5 my-5'>
            <div className='w-[100px] h-[100px] rounded-lg'>
                <img alt='gym pic' className='w-full h-full rounded-full' src="https://th.bing.com/th/id/OIP.b3ggclKqEU-oa6NNiTeiJAHaE7?w=263&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"/>
            </div>
            <div>
                <div className='text-2xl'>{greeting}</div>
                <div className='text-xl mt-1 font-semibold'>admin</div>
            </div>
        </div>


        <div className='mt-10 py-10  border-t-2 border-gray-700'>
        <div className='flex gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black'>
            <div><HomeIcon/></div>
            <div>Dashboard</div>
        </div>

        <div className='flex mt-5 gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black'>
            <div><GroupIcon/></div>
            <div>Members</div>
        </div>

        <div className='flex mt-5 gap-8 font-semibold text-xl bg-slate-800 p-3 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black'>
            <div><LogoutIcon/></div>
            <div>Logout</div>
        </div>

        
        </div>
    </div>
  )
}

export default Sidebar