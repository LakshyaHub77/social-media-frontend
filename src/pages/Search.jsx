import React, { useEffect, useState } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";
import defImg from "../assets/default.webp";
import { useNavigate } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";
import axios from 'axios';
import { serverUrl } from '../App.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchData } from '../redux/userSlice';

function Search() {
    const navigate = useNavigate();
    const [input, setInput] = useState("");
    const dispatch = useDispatch();
    const { searchData } = useSelector(state => state.user);

    const handleSearch = async (e) => {
        if (e) e.preventDefault(); // Safe for form submit
        
        try {
            const result = await axios.get(
                `${serverUrl}/api/user/search?keyWord=${encodeURIComponent(input.trim())}`, 
                { withCredentials: true }
            );
            dispatch(setSearchData(result.data));
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (input.trim()) {
            handleSearch();
        } else {
            dispatch(setSearchData([]));
        }
    }, [input]);

    return (
        <div className='w-full min-h-[100vh] bg-black flex flex-col items-center gap-[20px] p-[20px]'>
            {/* Header */}
            <div className='w-full h-[80px] flex items-center gap-[20px] px-[20px]'>
                <IoMdArrowRoundBack 
                    onClick={() => navigate('/')} 
                    className='text-white w-[25px] cursor-pointer h-[25px]' 
                />
                <h1 className='text-white text-[24px] font-bold'>Search</h1>
            </div>

            {/* Search Bar */}
            <div className='w-full max-w-[600px]'>
                <form 
                    onSubmit={handleSearch} 
                    className='w-full h-[60px] rounded-full bg-[#1a1a1a] flex items-center px-[20px] gap-[12px] shadow-2xl'
                >
                    <IoSearch className='w-[24px] h-[24px] text-gray-400 flex-shrink-0' />
                    <input 
                        type="text" 
                        placeholder='Search users...' 
                        className='w-full h-full outline-none bg-transparent text-white text-[18px] placeholder-gray-400'
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                </form>
            </div>

            {/* Results */}
            <div className='w-full max-w-[600px] flex flex-col gap-[16px] px-[10px] flex-1'>
                {searchData?.length > 0 ? (
                    searchData.map((user, index) => (
                        <div 
                            key={user._id || index}
                            className='w-full h-[70px] bg-[#1a1a1a] rounded-2xl flex items-center gap-[16px] px-[20px] cursor-pointer hover:bg-[#2a2a2a] transition-all group'
                            onClick={() => navigate(`/profile/${user.userName}`)}
                        >
                            <div className='w-[50px] h-[50px] rounded-full overflow-hidden ring-2 ring-white/20 group-hover:ring-white/40 transition-all'>
                                <img 
                                    src={user.profileImage || defImg} 
                                    className='w-full h-full object-cover' 
                                    alt={user.userName} 
                                />
                            </div>
                            <div className='flex-1 min-w-0'>
                                <div className='text-white text-[16px] font-semibold truncate'>{user.userName}</div>
                                <div className='text-gray-400 text-[14px] truncate'>{user.name}</div>
                            </div>
                            <div className='w-[4px] h-[4px] bg-green-500 rounded-full'></div>
                        </div>
                    ))
                ) : input.trim() ? (
                    <div className='w-full text-center py-[40px]'>
                        <p className='text-gray-400 text-[16px]'>No users found for "{input}"</p>
                    </div>
                ) : (
                    <div className='w-full text-center py-[40px]'>
                        <p className='text-gray-400 text-[16px]'>Start typing to search users...</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Search;