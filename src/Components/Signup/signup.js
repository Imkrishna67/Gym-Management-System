import React,{useState} from 'react'
import './signup.css';
import Modal from '../Modal/Modal';
import ForgotPassword from '../ForgotPassword/forgotPassword';
const Signup = () => {

    const[forgotPassword, setForgotPassword]=useState(false);

    const handleClose=()=>{
        setForgotPassword(prev=>!prev);
    }

  

  return (
    <div className='customSignup w-1/3 p-10 mt-20 ml-20 bg-opacity-50 bg-gray-800 h-[450px] overflow-y-auto'>
          <div className='font-sans text-white text-center text-3xl font-bold mb-10'>Register Your GYM</div>
          <input type='text'className='w-full my-10 p-2 rounded-lg text-white' style={{ border: '1px solid white' }} placeholder='Enter Email' />
          <input type='text'className='w-full mb-10 p-2 rounded-lg text-white' style={{ border: '1px solid white' }} placeholder='Enter GYM Name' />
          <input type='text'className='w-full mb-10 p-2 rounded-lg text-white' style={{ border: '1px solid white' }} placeholder='Enter userName' />
          <input type='password'className='w-full mb-10 p-2 rounded-lg text-white' style={{ border: '1px solid white' }}  placeholder='Enter Password' />
          <input type='file' className='w-full mb-10 p-2 rounded-lg text-white ' style={{ border: '1px solid white' }}/>
          <img src="https://imgs.search.brave.com/h5wvqlVFV63xSF9qUujERGb4aFXzlAt5a5lJB6wx7m0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjIv/NjUzLzgxNi9zbWFs/bC9kdW1iYmVsbHMt/b24tdGhlLWZsb29y/LWluLXRoZS1neW0t/d2VpZ2h0bGlmdGlu/Zy1nZW5lcmF0aXZl/LWFpLWZyZWUtcGhv/dG8uanBn" className='mb-10 h-[200px] w-[250px]' />
          <div className='p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer'>Register</div>
          <div className='p-2 mt-5 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={()=>handleClose()}>Forgot Password</div>
       {forgotPassword && <Modal handleClose={handleClose} content={<ForgotPassword/>}/>}
          </div>
  )
}

export default Signup