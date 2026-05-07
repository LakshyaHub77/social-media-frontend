import React from 'react'
import { IoHomeSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdOutlineOndemandVideo } from "react-icons/md";
import { FaRegSquarePlus } from "react-icons/fa6";

import defImg from "../assets/default.webp"
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';



function Nav() {
  const navigate=useNavigate()
  const {userData}=useSelector(state=>state.user)
  return (
    <div className='w-[90%] lg:w-[40%] h-[80px] bg-black flex justify-around items-center fixed bottom-[20px] rounded-full shadow-2xl shadow-[#000000] z-[100]'>
<div className='text-white cursor-pointer w-[25px] h-[25px]' onClick={()=>navigate("/")}><IoHomeSharp className='text-white cursor-pointer w-[25px] h-[25px]'/></div>
<div className='text-white cursor-pointer w-[25px] h-[25px]' onClick={()=>navigate("/search")}><FaSearch className='text-white cursor-pointer w-[25px] h-[25px]' /></div>
<div className='text-white cursor-pointer w-[25px] h-[25px]' onClick={()=>navigate("/upload")}><FaRegSquarePlus className='text-white cursor-pointer w-[25px] h-[25px]' /></div>
<div className='text-white cursor-pointer w-[25px] h-[25px]' onClick={()=>navigate("/loops")}><MdOutlineOndemandVideo  className='text-white cursor-pointer w-[25px] h-[25px]'/></div>
 <div className='w-[40px] cursor-pointer h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden' onClick={()=>navigate(`/profile/${userData.userName}`)}>
        <img src={ userData.profileImage ||  defImg} alt="" className='w-full object-cover'/>

    </div>
    </div>
  )
}

export default Nav