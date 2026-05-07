import React from 'react';
import defImg from "../assets/default.webp";
import { useNavigate } from 'react-router-dom';
import FollowButton from './FollowButton';

function OtherUser({ user }) {
    const navigate = useNavigate();

    return (
        <div className='w-full p-2 lg:p-3 flex items-center justify-between gap-2 lg:gap-3 h-[60px] lg:h-[70px] group hover:bg-white/5 transition-all duration-200 rounded-lg lg:rounded-xl backdrop-blur-sm border border-gray-800/50 hover:border-gray-700/50 hover:shadow-lg lg:hover:shadow-xl hover:shadow-black/20'>
            {/* Left - Avatar + Info - 80% width */}
            <div className='flex items-center gap-2 lg:gap-3 flex-1 min-w-0 max-w-[80%]'>
                <div 
                    className='w-10 lg:w-12 h-10 lg:h-12 rounded-lg lg:rounded-xl overflow-hidden ring-1 lg:ring-2 ring-transparent group-hover:ring-white/20 transition-all flex-shrink-0 cursor-pointer hover:scale-[1.03]'
                    onClick={() => navigate(`/profile/${user.userName}`)}
                >
                    <img 
                        src={user.profileImage || defImg} 
                        alt="" 
                        className='w-full h-full object-cover'
                    />
                </div>
                
                <div className='flex flex-col min-w-0 flex-1 py-1'>
                    <div className='text-white text-xs lg:text-sm font-bold truncate leading-tight line-clamp-1'>{user.userName}</div>
                    <div className='text-gray-400 text-[10px] lg:text-xs truncate leading-[1.1] line-clamp-1'>{user.name}</div>
                </div>
            </div>

            {/* Right - Follow Button - Fixed small size */}
            <div className='flex-shrink-0 w-[55px] lg:w-[70px] h-[32px] lg:h-[36px] ml-1 lg:ml-2'>
                <FollowButton 
                    tailwind='px-1.5 lg:px-2 py-1 w-full h-full bg-white/95 backdrop-blur-sm rounded-lg lg:rounded-xl text-[9px] lg:text-xs font-bold shadow-sm hover:shadow-md hover:shadow-white/20 transition-all border border-white/20 hover:bg-white hover:scale-[1.01] active:scale-[0.98]'
                    targetUserId={user._id}
                />
            </div>
        </div>
    );
}

export default OtherUser;