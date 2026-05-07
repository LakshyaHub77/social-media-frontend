import React, { useState } from 'react'
import { ClipLoader } from 'react-spinners'
import {serverUrl} from "../App.jsx"
import axios from 'axios'
function ForgotPassword() {

const [step,setStep]=useState(1)

const [inputClicked,setinputclicked]=useState({
    email:false,
    otp:false,
    newPassword:false,
    confirmNewPassword:false
})

const [email,setEmail]=useState("")
const [otp,setotp]=useState("")
const [newPassword,setNewPassword]=useState("")
const [confirmNewPassword,setConfirmNewPassword]=useState("")
const [loading,setLoading]=useState(false)

const [err,setErr]=useState("")



const handleStep1=async()=>{
        setLoading(true)
        setErr("")
    try {
        
const result=await axios.post(`${serverUrl}/api/auth/sendOtp`,{email},{withCredentials:true})
console.log(result.data);
setStep(2)
setLoading(false)
    } catch (error) {
         setErr(error?.response?.data?.message)
        console.log(error);
        setLoading(false)
    }
}

const handleStep2=async()=>{
    setLoading(true)
    setErr("")
    try {
        
const result=await axios.post(`${serverUrl}/api/auth/verifyOtp`,{email,otp},{withCredentials:true})
console.log(result.data);
setStep(3)

setLoading(false)

    } catch (error) {
        setErr(error?.response?.data?.message)
        console.log(error);
        setLoading(false)

    }
}

const handleStep3=async()=>{
      if(newPassword !==confirmNewPassword){
          
             return setErr("Password does not match");    
                    
         }
    setErr("")
    
    setLoading(true)
    try {
      
        
const result=await axios.post(`${serverUrl}/api/auth/resetPassword`,{email,password:newPassword},{withCredentials:true})
console.log(result.data);
  setLoading(false)
  
    } catch (error) {
        setErr(error?.response?.data?.message)

        console.log(error);
          setLoading(false)
    }
}












return (
    <div className='w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center'>
{step==1 &&<div className='w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]'>

<h2 className='text-[30px] font-semibold'>Forgot Password</h2>
<div className='relative mt-[30px] flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,email:true})}>
<label htmlFor="email" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.email ? "top-[-15px]":""}`}>Enter Your E-mail</label>
    <input type="email" name="email" id="email" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setEmail(e.target.value)} value={email}/>

</div>
{err && 
<p className='text-red-500 font-bold'>{err}</p>
}
<button className='w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[20px]'  disabled={loading} onClick={handleStep1} >{loading ? <ClipLoader size={30} color='white' />:"Send OTP"}</button>

</div>

}


{step==2 && <div className='w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]'>

<h2 className='text-[30px] font-semibold'>Forgot Password</h2>
<div className='relative mt-[30px] flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,otp:true})}>
<label htmlFor="otp" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.email ? "top-[-15px]":""}`}>Enter OTP</label>
    <input type="text" name="otp" id="otp" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setotp(e.target.value)} value={otp}/>

</div>
{err && 
<p className='text-red-500 font-bold'>{err}</p>
}
<button className='w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[20px]'  disabled={loading} onClick={handleStep2} >{loading ? <ClipLoader size={30} color='white' />:"Submit"}</button>

</div>}

{step==3 && <div className='w-[90%] max-w-[500px] h-[500px] bg-white rounded-2xl flex justify-center items-center flex-col border-[#1a1f23]'>

<h2 className='text-[30px] font-semibold'>Reset Password</h2>
<div className='relative mt-[30px] flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,newPassword:true})}>
<label htmlFor="newPassword" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.newPassword ? "top-[-15px]":""}`}>Enter new Password</label>
    <input type="text" name="newPassword" id="newPassword" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setNewPassword(e.target.value)} value={newPassword}/>

</div>
<div className='relative mt-[30px] flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,confirmNewPassword:true})}>
<label htmlFor="confirmNewPassword" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.confirmNewPassword ? "top-[-15px]":""}`}>Confirm password</label>
    <input type="text" name="confirmNewPassword" id="confirmNewPassword" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setConfirmNewPassword(e.target.value)} value={confirmNewPassword}/>

</div>
{err && 
<p className='text-red-500 font-bold'>{err}</p>
}
<button className='w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[20px]'  disabled={loading} onClick={handleStep3} >{loading ? <ClipLoader size={30} color='white' />:"Reset Password"}</button>

</div>}

</div>
  )
}

export default ForgotPassword