import React from 'react'
import defImg from "../assets/default.webp"
import { LuCirclePlus } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import {serverUrl} from "../App.jsx"
import { setStoryData } from '../redux/storySlice.js';

function StoryCard({ProfileImage,userName,story}) {
  const navigate=useNavigate()
const {userData}=useSelector(state=>state.user)


const handleViewers=async()=>{

try {
  const result=await axios.get(`${serverUrl}/api/story/view/${story._id}`,{withCredentials:true})
  setStoryData(result.data)
  console.log(result);
} catch (error) {
  console.log(error);
  
}

}

const handleClick=()=>{
  if(!story ){
    navigate("/upload")
  }else if(story && userName=="yours story"){
  navigate(`/story/${userData.userName}`)
  handleViewers()
  console.log(story);
  console.log(userName);
  
  }else {
    handleViewers() 
    navigate(`/story/${userName}`)
  }

}



  return (
    <div className='flex flex-col w-[80px]' onClick={handleClick}>
        <div className={`w-[80px] h-[80px] ${story!=null?"bg-gradient-to-b from-blue-500 to-blue-950":null} relative rounded-full flex justify-center items-center`}>
            <div className='w-[70px] h-[70px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
                <img src={ProfileImage || defImg} alt="" className='w-full object-cover'/>
                {!story && <div>
                    <LuCirclePlus className='rounded-full w-[25px] h-[25px] absolute bottom-0 bg-white text-black right-[10px]' />

        </div>}
    
            </div>
            </div>
            <div className='text-[14px] text-center truncate w-full text-white'>{userName}
                
            </div>
    </div>
  )
}

export default StoryCard