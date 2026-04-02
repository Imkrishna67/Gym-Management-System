import React,{useState} from 'react'

const ForgotPassword = () => {

    const [emailSubmit, setEmailSubmit]= useState(false)
    const [otpValidate, setotpValidate]=useState(false)
    const [contentValue, setcontentValue]= useState("Submit your email id")
    const handleSubmit=()=>{
        if (!emailSubmit) {
            setEmailSubmit(true)
            setcontentValue("Submit your OTP")
        } else if(emailSubmit && !otpValidate){
            setotpValidate(true)
             setcontentValue("Submit your new Password")

        }
    }

  return (
     <div className='w-full'>
                <div className='w-full mb-5'>
                    <div>Enter your Email</div>
  <input type='text'className='w-1/2 p-2 rounded-lg text-black border-2 border-slate-400'  placeholder='Enter Email' />
                </div>

               {
                emailSubmit &&  <div className='w-full mb-5'>
                    <div>Enter your OTP</div>
  <input type='text'className='w-1/2 p-2 rounded-lg text-black border-2 border-slate-400'  placeholder='Enter OTP' />
                </div>
               }
               
               
               {
                otpValidate &&  <div className='w-full mb-5'>
                    <div>Enter your New Password</div>
  <input type='text'className='w-1/2 p-2 rounded-lg text-black border-2 border-slate-400'  placeholder='Enter your New Password' />
                </div>
               }

                <div className='bg-slate-800 text-white mx-auto w-2/3 p-3 rounded-lg text-center font-semibold border-2 cursor-pointer hover:bg-white hover:text-black' onClick={()=>handleSubmit()}>{contentValue}</div>
            </div>
  )
}

export default ForgotPassword