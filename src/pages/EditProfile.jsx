import React, { useRef, useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import defImg from "../assets/default.webp"
import { serverUrl } from '../App.jsx';
import { setProfileData, setUserData } from '../redux/userSlice';


import { ClipLoader } from 'react-spinners';
import axios from 'axios';

function EditProfile() {
    const {userData}=useSelector(state=>state.user)
    const navigate=useNavigate()

const imageInput=useRef()
const [frontendImage,setFrontendImage]=useState(userData.profileImage ||defImg)
const [backendImage,setbackendImage]=useState(null)
const [name,setName]=useState(userData.name || "")
const [userName,setUserName]=useState(userData.userName || "")
const [bio,setBio]=useState(userData.bio||"")
const [profession,setProfession]=useState(userData.profession||"")
const [gender,setGender]=useState(userData.gender||"")
const [loading,setLoading]=useState(false)

const dispatch=useDispatch()



const handleImage=(e)=>{

const file=e.target.files[0]
setbackendImage(file)

setFrontendImage(URL.createObjectURL(file))




}

const handleEditProfile=async()=>{
    setLoading(true)
    try {
        const formdata=new FormData()
        formdata.append("name",name)
        formdata.append("userName",userName)
        formdata.append("bio",bio)
        formdata.append("profession",profession)
        formdata.append("gender",gender.toLowerCase())
        if(backendImage){
            formdata.append("profileImage",backendImage)
        }
        const result=await axios.post(`${serverUrl}/api/user/editProfile`,formdata,{withCredentials:true})
        dispatch(setProfileData(result.data))
        dispatch(setUserData(result.data))
        setLoading(false)
        navigate(`/profile/${userData.userName}`)
    } catch (error) {
        console.log(error)
        setLoading(false)

    }
}






  return (
    <div className='w-full p-[20px] min-h-[100vh] bg-black flex items-center flex-col gap-[20px]'>

<div className='w-full h-[80px]  flex items-center gap-[20px] px-[20px] ' >
    <IoMdArrowRoundBack onClick={()=>navigate(`/profile/${userData.userName}`)} className='text-white w-[25px] cursor-pointer h-[25px]'/>
    <h1 className='text-white text-[20px] font-semibold '>Edit Profile</h1>
    
    </div>

 <div className='w-[80px] h-[80px] md:w-[100px] md:h-[140px] border-2 border-black rounded-full cursor-pointer overflow-hidden ' onClick={()=>imageInput.current.click()}>
    <input type="file" accept='image/*' ref={imageInput} hidden onChange={handleImage}/>
            <img src={frontendImage} alt="" className='w-full object-cover'/>
    
        </div>

<div className='text-blue-500 text-center text-[18px] font-semibold cursor-pointer' onClick={()=>imageInput.current.click()}>Change your Profile Picture</div>
<input type="text" className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl px-[20px] outline-none text-white font-semibold' placeholder='Enter your name' name="" id="" value={name} onChange={(e)=>setName(e.target.value)}/>
<input type="text" className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl px-[20px] outline-none text-white font-semibold' placeholder='Enter your username' name="" id="" value={userName} onChange={(e)=>setUserName(e.target.value)}/>
<input type="text" className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl px-[20px] outline-none text-white font-semibold' placeholder='Bio' name="" id="" value={bio} onChange={(e)=>setBio(e.target.value)}/>
<input type="text" className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl px-[20px] outline-none text-white font-semibold' placeholder='Profession' name="" id="" value={profession} onChange={(e)=>setProfession(e.target.value)}/>
<input type="text" className='w-[90%] max-w-[600px] h-[60px] bg-[#0a1010] border-2 border-gray-700 rounded-2xl px-[20px] outline-none text-white font-semibold' placeholder='Gender' name="" id="" value={gender} onChange={(e)=>setGender(e.target.value)}/>
<button className='px-[10px] w-[60%] max-w-[400px] py-[5px] h-[50px] bg-[white] cursor-pointer rounded-2xl' onClick={handleEditProfile}>{loading?<ClipLoader size={30} color='black'/>:"Save Profile"}</button>
    </div>
  )
}

export default EditProfile