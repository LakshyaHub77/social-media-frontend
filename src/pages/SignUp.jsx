import React, { useState } from 'react'
import logo from "../assets/logo.png"
import logo2 from "../assets/logo2.png"
import { FaEyeSlash } from "react-icons/fa";
import axios from 'axios';
import { FaEye } from "react-icons/fa";
import { serverUrl } from '../App';
import {ClipLoader} from "react-spinners"
import { useNavigate } from 'react-router-dom';
import {useDispatch} from 'react-redux'
import { setUserData } from '../redux/userSlice';
function SignUp() {

const [inputClicked,setinputclicked]=useState({
    name:false,
    userName:false,
    email:false,
    password:false
})
const [showPassword,setShowPassword]=useState(false)
const [loading,setLoading]=useState(false)
const [name,setName]=useState("")
const [userName,setUserName]=useState("")
const [email,setEmail]=useState("")
const [password,setPassword]=useState("")
const [err,setErr]=useState("")
const navigate=useNavigate()
const dispatch=useDispatch()
const handleSignUp=async ()=>{
    setLoading(true)
    setErr("")
try {
    const result=await axios.post(`${serverUrl}/api/auth/signup`,
    {name,userName,email,password},{withCredentials:true})
dispatch(setUserData(result.data))
console.log(result.data);
setLoading(false)
} catch (error) {
    setErr(error?.response?.data?.message)
    console.log(`SignUp error ${error}`);
    setLoading(false)
    
}




}








  return (
    <div className='w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center'>
<div className='w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex justify-center items-center overflow-hidden border-2 border-[#1a1f23]'>


<div className='w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]'>

<div className='flex gap-[10px] items-center text-[20px] font-semibold mt-[40px] '>
    <span>Sign Up to</span>
    <img src={logo} alt="" className='w-[80px]' />
</div>


<div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl mt-[30px] border-2 border-black' onClick={()=>setinputclicked({...inputClicked,name:true})}>
<label htmlFor="name" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.name ? "top-[-15px]":""}`}>Enter Your name</label>
    <input type="text" name="name" id="name" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setName(e.target.value)} value={name}/>

</div>
<div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,userName:true})}>
<label htmlFor="userName" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.userName ? "top-[-15px]":""}`}>Enter Your Username</label>
    <input type="text" name="userName" id="userName" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setUserName(e.target.value)} value={userName}/>

</div>
<div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,email:true})} >
<label htmlFor="email" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.email ? "top-[-15px]":""}`}>Enter Your E-mail</label>
    <input type="email" name="email" id="email" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setEmail(e.target.value)} value={email}/>

</div>
<div className='relative flex items-center justify-start w-[90%] h-[50px] rounded-2xl  border-2 border-black' onClick={()=>setinputclicked({...inputClicked,password:true})}>
<label htmlFor="password" className={`text-gray-700 absolute left-[20px] p-[5px] text-[15px] bg-white ${inputClicked.password ? "top-[-15px]":""}`}>Enter Password</label>
    <input type={showPassword ? "text" : "password"} name="password" id="password" className='w-[100%] h-[100%] rounded-2xl px-[20px] outline-none border-0' required onChange={(e)=>setPassword(e.target.value)} value={password}/>
{!showPassword ? 
<FaEye className='absolute cursor-pointer right-[20px] w-[25px] h-[25px] ' onClick={()=>setShowPassword(true)}/>
:
<FaEyeSlash  className='absolute cursor-pointer right-[20px] w-[25px] h-[25px] ' onClick={()=>setShowPassword(false)}/>


}


</div>
{err && 
<p className='text-red-500 font-bold'>{err}</p>
}

<button className='w-[70%] px-[20px] py-[10px] bg-black text-white font-semibold h-[50px] cursor-pointer rounded-2xl mt-[20px]' onClick={handleSignUp} disabled={loading} >{loading ? <ClipLoader size={30} color='white' />:"Sign Up"}</button>
<p className='cursor-pointer text-gray-800' onClick={()=>navigate("/signin")}>Already have an account ? <span className='border-b-2 border-b-black pb-[2px] text-black' >Sign In</span></p>



</div>




<div className='md:w-[50%] h-full hidden lg:flex justify-center items-center bg-[#000000] flex-col gap-[10px] text-white text-[16px] font-semibold rounded-l-[30px] shadow-2xl shadow-black '>

    <img src={logo2} alt="" className='w-[40%] ' />
    <p className=''>Not Just A Platform ,It's A VYBE</p>

</div>
















</div>
    </div>
  )
}

export default SignUp