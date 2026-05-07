import React, { useState } from 'react'
import logo2 from "../assets/logo2.png"
import { FaRegHeart } from "react-icons/fa";
import defImg from "../assets/default.webp"
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {serverUrl} from '../App.jsx'
import { setUserData } from '../redux/userSlice';
import axios from 'axios';
import OtherUser from './OtherUser.jsx';
import Notifications from '../pages/Notifications.jsx';

function LeftHome() {
    const {userData, suggestedUsers} = useSelector(state => state.user)
    const {notificationData} = useSelector(state => state.user)
    const [showNotification, setShowNotification] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogOut = async () => {
        try {
            const result = await axios.get(`${serverUrl}/api/auth/signout`, {withCredentials: true})
            console.log("Logout successfullt");
            dispatch(setUserData(null))
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className={`w-full lg:w-[300px] xl:w-[340px] hidden lg:block h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black border-r border-gray-900/50 backdrop-blur-sm ${showNotification ? "overflow-hidden" : "overflow-auto"}`}>
            {/* Header - Responsive */}
            <div className='w-full h-[70px] lg:h-[80px] xl:h-[90px] flex items-center justify-between px-3 lg:px-4 xl:px-6 py-2 lg:py-3 xl:py-4 border-b border-gray-900/50 backdrop-blur-md shadow-2xl'>
                <img src={logo2} alt="" className='w-14 lg:w-16 xl:w-20 h-8 lg:h-10 xl:h-12 object-contain hover:scale-105 transition-transform' />
                <div 
                    className='relative p-1.5 lg:p-2 rounded-lg lg:rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer transition-all group flex-shrink-0'
                    onClick={() => setShowNotification(prev => !prev)}
                >
                    <FaRegHeart className='text-white/90 w-5 lg:w-6 h-5 lg:h-6 group-hover:scale-110 transition-all' />
                    {notificationData?.length > 0 && notificationData.some((noti) => !noti.isRead) && (
                        <div className='w-2.5 h-2.5 lg:w-3 lg:h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full absolute -top-0.5 lg:-top-1 -right-0.5 lg:-right-1 border-2 border-black shadow-lg animate-pulse'></div>
                    )}
                </div>
            </div>

            {/* Profile & Logout */}
            {!showNotification && (
                <div className='px-3 lg:px-4 xl:px-6 py-3 lg:py-4 border-b border-gray-900/50 backdrop-blur-md'>
                    <div className='flex items-center justify-between gap-3 lg:gap-4 group'>
                        <div className='flex items-center gap-2 lg:gap-3 xl:gap-4 cursor-pointer hover:scale-[1.02] transition-all flex-1 min-w-0' onClick={() => navigate(`/profile/${userData?.userName}`)}>
                            <div className='w-12 lg:w-14 xl:w-16 h-12 lg:h-14 xl:h-16 rounded-xl lg:rounded-2xl overflow-hidden ring-2 lg:ring-3 ring-transparent group-hover:ring-white/30 bg-gradient-to-br from-white/10 to-transparent shadow-xl lg:shadow-2xl flex-shrink-0'>
                                <img src={userData?.profileImage || defImg} alt="" className='w-full h-full object-cover' />
                            </div>
                            <div className='flex flex-col min-w-0 flex-1'>
                                <div className='text-white text-sm lg:text-base xl:text-lg font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text truncate'>
                                    {userData?.userName}
                                </div>
                                <div className='text-gray-400 text-xs lg:text-sm font-medium truncate'>
                                    {userData?.name}
                                </div>
                            </div>
                        </div>
                        <button 
                            className='px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-semibold text-gray-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-lg lg:rounded-xl backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all shadow-md lg:shadow-lg hover:shadow-xl flex-shrink-0 whitespace-nowrap'
                            onClick={handleLogOut}
                        >
                            Log Out
                        </button>
                    </div>
                </div>
            )}

            {/* Suggested Users */}
            {!showNotification && (
                <div className='p-3 lg:p-4 xl:p-6 space-y-3 lg:space-y-4 flex-1 overflow-hidden'>
                    <div className='flex items-center gap-2 lg:gap-3 mb-4 lg:mb-6 pb-3 lg:pb-4 border-b border-gray-900/50'>
                        <div className='w-1.5 lg:w-2 h-6 lg:h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full'></div>
                        <h2 className='text-white text-lg lg:text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text truncate'>Suggested</h2>
                    </div>
                    
                    <div className='space-y-2 max-h-[calc(100vh-240px)] lg:max-h-[calc(100vh-280px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700/50 scrollbar-track-gray-900/50 pr-1'>
                        {suggestedUsers && suggestedUsers.slice(0, 3).map((user, index) => (
                            <OtherUser key={user._id || index} user={user} />
                        ))}
                        {(!suggestedUsers || suggestedUsers.length === 0) && (
                            <div className='w-full h-24 lg:h-32 flex flex-col items-center justify-center text-center text-gray-500 bg-white/5 rounded-xl lg:rounded-2xl backdrop-blur-sm border border-gray-800/50 py-2 lg:py-4'>
                                <div className='w-10 lg:w-12 h-10 lg:h-12 bg-white/20 rounded-lg lg:rounded-xl flex items-center justify-center mb-2 lg:mb-3'>
                                    <FaRegHeart className='w-5 lg:w-6 h-5 lg:h-6 text-gray-400' />
                                </div>
                                <p className='text-xs lg:text-sm leading-tight'>No suggestions yet</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Notifications */}
            {showNotification && <Notifications />}
        </div>
    );
}

export default LeftHome;