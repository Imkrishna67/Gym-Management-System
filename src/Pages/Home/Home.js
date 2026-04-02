import React from 'react'
import Login from '../../Components/Login/login'
import Signup from '../../Components/Signup/signup'

const Home = () => {
  return (
    <div className='w-full h-[100vh]'>
        <div className='border-2 border-slate-800 bg-slate-800 text-white p-5 font-semibold text-xl'> Welcome to GYM Management System</div>
        <div className='w-full bg-cover flex justify-center h-[100%] bg-[url("https://imgs.search.brave.com/7AReycLLurG8AUZhzj-fCJGFN6E9Lj2lIaLfuNR605g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzMv/ODgwLzgzOS9zbWFs/bC95b3VuZy1tYW4t/c3RhbmRpbmctc3Ry/b25nLWluLXRoZS1n/eW0tYW5kLWZsZXhp/bmctbXVzY2xlcy1t/dXNjdWxhci1hdGhs/ZXRpYy1ib2R5YnVp/bGRlci1maXRuZXNz/LW1vZGVsLXBvc2lu/Zy1hZnRlci1leGVy/Y2lzZXMtbWFuLXRy/YWluaW5nLWF0LWd5/bS1maXRuZXNzLWNs/dWItYXQtcmluZ3Mt/YmFjay12aWV3LWFp/LWdlbmVyYXRlZC1m/cmVlLXBob3RvLmpw/Zw")]'>
        <div className='w-full lg:flex gap-50'>

      <Login/>
        <Signup/>

        </div>
        </div>
    </div>
  )
}

export default Home