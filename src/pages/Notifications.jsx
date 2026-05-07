import React, { useEffect } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import NotificationCard from '../components/NotificationCard';
import { serverUrl } from '../App.jsx';
import getAllNotifications from '../hooks/getAllNotifications';
import { setNotificationData } from '../redux/userSlice';
import axios from 'axios';

function Notifications() {


    
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const {notificationData}=useSelector(state=>state.user)
const ids=notificationData.map((n)=>n._id)

const markAsRead=async()=>{

    try {
        
const result=await axios.post(`${serverUrl}/api/user/markAsRead`,{notificationId:ids},{withCredentials:true})
await fetchNotifications()
    } catch (error) {
        console.log(error);
        
    }
}


const fetchNotifications=async()=>{
try {
    const result=await axios.get(`${serverUrl}/api/user/getAllNotifications`,{withCredentials:true})
    dispatch(setNotificationData(result.data))
} catch (error) {
    console.log(error);
    
}

}

useEffect(()=>{
markAsRead()

},[])
  return (
    <div className='w-full h-[100vh] bg-black'>
        
       <div className='w-full h-[80px] lg:hidden  flex items-center gap-[20px] px-[20px] ' >
           <IoMdArrowRoundBack onClick={()=>navigate(`/`)} className='text-white w-[25px] cursor-pointer h-[25px]'/>
           <h1 className='text-white text-[20px] font-semibold '>Notifications</h1>
           
           </div>
        
        <div className='w-full px-[10px] h-[100%] flex flex-col gap-[20px] overflow-auto'>
{notificationData?.map((noti,index)=>{
    return (
    <NotificationCard noti={noti} key={index} />
    )
})}
        </div>
        </div>
  )
}

export default Notifications