import React from 'react';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import OnlineUsers from '../components/OnlineUsers';
import { setSelectedUser } from '../redux/messageSlice';
import defImg from "../assets/default.webp";

function Messages() {
    const { userData } = useSelector(state => state.user);
    const { onlineUsers } = useSelector(state => state.socket);
    const { previousChatUsers } = useSelector(state => state.message);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isUserOnline = (userId) => {
        // Guard against undefined/null
        if (!onlineUsers || !Array.isArray(onlineUsers) || !userId) {
            return false;
        }
        
        return onlineUsers.some(online => 
            online?._id?.toString() === userId.toString()
        );
    };
    return (
        <div className='w-full min-h-screen bg-gradient-to-br from-black via-[#111] to-black flex flex-col'>
            {/* Header */}
            <div className='w-full h-[70px] flex items-center justify-between px-6 shadow-2xl backdrop-blur-md'>
                <div className='flex items-center gap-4'>
                    <IoMdArrowRoundBack 
                        onClick={() => navigate("/")} 
                        className='text-white/90 w-7 lg:hidden h-7 cursor-pointer hover:scale-110 transition-all hover:text-white' 
                    />
                    <div className='flex flex-col'>
                        <h1 className='text-white text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent'>
                            Messages
                        </h1>
                        <div className='w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-1'></div>
                    </div>
                </div>
            </div>

            {/* Online Users Bar */}
            <div className='w-full px-6 py-4 border-b border-gray-900/50 backdrop-blur-md sticky top-[70px] z-10 bg-black/80'>
                <div className='w-full h-[70px] flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900'>
                    {userData.following?.map((user, index) => (
                        isUserOnline(user._id) && (
                            <div key={user._id || index} className='flex-shrink-0'>
                                <OnlineUsers user={user} />
                            </div>
                        )
                    ))}
                 
                </div>
            </div>

            {/* Previous Chats */}
            <div className='w-full flex-1 overflow-y-auto px-4 py-6 space-y-3 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900'>
                {previousChatUsers?.length > 0 ? (
                    previousChatUsers.map((user, index) => (
                        <div 
                            key={user._id || index}
                            className={`w-full group flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200 backdrop-blur-md
                                ${isUserOnline(user._id) 
                                    ? 'bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 hover:shadow-green-500/20 shadow-lg hover:scale-[1.02]'
                                    : 'bg-white/5 hover:bg-white/10 border border-gray-700/50 hover:border-gray-600/50 hover:shadow-xl shadow-black/20'
                                }`}
                            onClick={() => {
                                dispatch(setSelectedUser(user));
                                navigate("/messageArea");
                            }}
                        >
                            {/* Avatar */}
                            <div className='flex-shrink-0 relative'>
                                {isUserOnline(user._id) ? (
                                    <OnlineUsers user={user} />
                                ) : (
                                    <div className='w-14 h-14 border-2 border-gray-700 rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-gray-500/50 transition-all'>
                                        <img 
                                            src={user.profileImage || defImg} 
                                            alt="" 
                                            className='w-full h-full object-cover'
                                        />
                                    </div>
                                )}
                            </div>

                            {/* User Info */}
                            <div className='flex-1 min-w-0'>
                                <div className='text-white text-lg font-semibold truncate'>{user.userName}</div>
                                <div className='text-gray-400 text-sm truncate'>{user.name}</div>
                            </div>

                            {/* Status & Time */}
                            <div className='flex flex-col items-end gap-1 flex-shrink-0 ml-auto'>
                                {isUserOnline(user._id) ? (
                                    <>
                                        <div className='w-3 h-3 bg-green-400 rounded-full border-2 border-black'></div>
                                        <div className='text-blue-400 text-xs font-medium'>Active Now</div>
                                    </>
                                ) : (
                                    <div className='text-gray-500 text-xs'>Yesterday</div>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className='w-full h-[300px] flex flex-col items-center justify-center text-center text-gray-500'>
                        <div className='w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-4'>
                            <IoMdArrowRoundBack className='w-12 h-12 text-gray-400' />
                        </div>
                        <h3 className='text-xl font-semibold mb-2'>No chats yet</h3>
                        <p className='text-sm'>Start a conversation with someone</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Messages;