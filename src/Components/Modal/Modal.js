import React from 'react'
import ClearIcon from '@mui/icons-material/Clear';


const Modal = ({handleClose, content}) => {
  return (
    <div className='fixed top-0 left-0 w-full h-[100vh] bg-black/50 flex justify-center'>
      <div className='w-1/2 bg-white rounded-lg h-fit mt-32 p-5'>
     <div className='flex justify-between'>
        <div className='text-4xl font-semibold'>Forgot Password</div>
        <div onClick={()=>handleClose()}><ClearIcon sx={{fontSize:"32px", cursor:'pointer'}}/> </div>
        </div> 
        <div className='mt-10'>
            {content}
        </div>
      </div>
    </div>
  )
}

export default Modal