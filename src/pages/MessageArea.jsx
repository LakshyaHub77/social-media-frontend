import React, { useEffect, useRef, useState } from 'react'
import { IoMdArrowRoundBack } from 'react-icons/io'
import { useDispatch, useSelector } from 'react-redux'
import defImg from "../assets/default.webp"
import { useNavigate, useParams } from 'react-router-dom'
import { FaRegImage } from "react-icons/fa6";
import { IoMdSend } from "react-icons/io";
import SenderMessage from '../components/SenderMessage'
import { serverUrl } from "../App.jsx"
import axios from 'axios'
import { setMessages, setSelectedUser } from '../redux/messageSlice.js'
import ReceiverMessage from '../components/receiverMessage.jsx'

function MessageArea() {
    const { selectedUserId } = useParams()
    const { selectedUser, messages } = useSelector(state => state.message)
    const { userData } = useSelector(state => state.user)
    const navigate = useNavigate()
    const [input, setInput] = useState("")
    const [frontendImage, setFrontendImage] = useState(null)
    const [backendImage, setBackendImage] = useState(null)
    const [chatUser, setChatUser] = useState(null)
    const imageInput = useRef()
    const dispatch = useDispatch()
    const messagesEndRef = useRef(null)
    const { socket } = useSelector(state => state.socket)

    const currentUserId = selectedUserId || selectedUser?._id

    // Scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages]);

    // Fetch chat user if missing
    useEffect(() => {
        const fetchChatUser = async () => {
            if (selectedUserId && (!selectedUser || selectedUser._id !== selectedUserId)) {
                try {
                    const result = await axios.get(`${serverUrl}/api/user/getProfile/${selectedUserId}`, { withCredentials: true })
                    setChatUser(result.data)
                    dispatch(setSelectedUser(result.data))
                } catch (error) {
                    console.log('Failed to fetch chat user:', error)
                }
            }
        }
        if (selectedUserId) fetchChatUser()
    }, [selectedUserId])

    const handleImage = (e) => {
        const file = e.target.files[0]
        if (file) {
            setBackendImage(file)
            setFrontendImage(URL.createObjectURL(file))
        }
    }

    const hanldeSendMessage = async (e) => {
        e.preventDefault()
        if (!input.trim() && !backendImage) return

        try {
            const formData = new FormData()
            formData.append("message", input)
            if (backendImage) {
                formData.append("image", backendImage)
            }
            const result = await axios.post(`${serverUrl}/api/message/send/${currentUserId}`, formData, { withCredentials: true })
            
            setFrontendImage(null)
            setBackendImage(null)
            imageInput.current.value = ""
            dispatch(setMessages([...messages, result.data]))
            setInput("")
        } catch (error) {
            console.log(error)
        }
    }

    const getAllMessages = async () => {
        if (!currentUserId) return
        try {
            const result = await axios.get(`${serverUrl}/api/message/getAll/${currentUserId}`, { withCredentials: true })
            dispatch(setMessages(result.data))
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getAllMessages()
    }, [currentUserId])

    useEffect(() => {
        const handleNewMessage = (mess) => {
            dispatch(setMessages([...messages, mess]))
        }
        socket?.on("newMessage", handleNewMessage)
        return () => socket?.off("newMessage", handleNewMessage)
    }, [socket, dispatch])

    const displayUser = chatUser || selectedUser

    if (!displayUser || !currentUserId) {
        return (
            <div className='w-full h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center'>
                <div className='text-center text-white/80 animate-pulse'>
                    <div className='w-20 h-20 mx-auto mb-6 rounded-full bg-white/10 flex items-center justify-center'>
                        <IoMdSend className='w-10 h-10 text-white/50' />
                    </div>
                    <h2 className='text-2xl lg:text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent'>
                        Loading Chat...
                    </h2>
                    <p className='text-sm lg:text-base text-gray-400'>Select a conversation to start messaging</p>
                </div>
            </div>
        )
    }

    return (
        <div className='w-full  h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col relative overflow-hidden'>
            {/* Header */}
            <div className='flex-shrink-0 h-[70px] lg:h-[80px] flex items-center gap-4 px-4 lg:px-6 py-3 lg:py-4 fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-2xl border-b border-gray-900/50 shadow-2xl'>
                <button 
                    onClick={() => navigate("/")} 
                    className='p-2 lg:p-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all group'
                >
                    <IoMdArrowRoundBack className='text-white w-6 h-6 lg:w-7 lg:h-7 group-hover:scale-110' />
                </button>
                
                <div 
                    className='flex items-center gap-3 lg:gap-4 p-2 lg:p-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer transition-all flex-1 min-w-0'
                    onClick={() => navigate(`/profile/${displayUser.userName}`)}
                >
                    <div className='w-12 h-12 lg:w-14 lg:h-14 rounded-2xl overflow-hidden ring-2 ring-white/20 bg-gradient-to-br from-white/20 hover:from-white/30 transition-all'>
                        <img src={displayUser.profileImage || defImg} alt="" className='w-full h-full object-cover' />
                    </div>
                    <div className='flex flex-col min-w-0 flex-1'>
                        <div className='text-white text-base lg:text-lg font-bold truncate bg-gradient-to-r from-white to-gray-200 bg-clip-text'>
                            {displayUser.userName}
                        </div>
                        <div className='text-gray-400 text-xs lg:text-sm truncate'>
                            {displayUser.name}
                        </div>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className='flex-1 pt-[90px] lg:pt-[110px] pb-4 px-4 lg:px-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700/50 scrollbar-track-gray-900/30 space-y-6 lg:space-y-8 bg-gradient-to-b from-transparent via-black/80 to-black'>
                {messages?.map((mess, index) => (
                    mess.sender.toString() === userData._id.toString() 
                        ? <SenderMessage key={mess._id || index} message={mess} />
                        : <ReceiverMessage key={mess._id || index} message={mess} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className='flex-shrink-0 h-[70px] lg:h-[80px] px-4 lg:px-8 py-4 lg:py-5 bg-black/95 backdrop-blur-2xl border-t border-gray-900/50 shadow-2xl'>
                <form 
                    className='w-full max-w-2xl mx-auto h-12 lg:h-14 rounded-3xl bg-[#131616]/90 backdrop-blur-xl border border-gray-700/50 hover:border-gray-600/50 transition-all flex items-center gap-3 lg:gap-4 px-4 lg:px-6 shadow-2xl hover:shadow-3xl' 
                    onSubmit={hanldeSendMessage}
                >
                    {frontendImage && (
                        <div className='absolute top-[-80px] lg:top-[-100px] right-8 lg:right-12 w-20 lg:w-24 h-20 lg:h-24 rounded-2xl overflow-hidden shadow-2xl ring-2 ring-purple-500/30 bg-gradient-to-br from-purple-500/10 to-pink-500/10'>
                            <img src={frontendImage} alt="" className='w-full h-full object-cover' />
                        </div>
                    )}

                    <input 
                        type="file" 
                        hidden 
                        accept='image/*' 
                        ref={imageInput} 
                        onChange={handleImage} 
                    />
                    
                    <div 
                        className='p-2 lg:p-3 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm cursor-pointer transition-all group flex-shrink-0 hover:scale-105'
                        onClick={() => imageInput.current.click()}
                    >
                        <FaRegImage className='text-white/90 w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110' />
                    </div>
                    
                    <input 
                        type="text" 
                        placeholder='Type a message...' 
                        className='flex-1 h-full px-4 lg:px-6 text-sm lg:text-base text-white outline-none bg-transparent placeholder-gray-500 resize-none' 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    
                    {(input.trim() || frontendImage) && (
                        <button 
                            type="submit"
                            className='w-11 lg:w-14 h-11 lg:h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-purple-600 hover:from-purple-500 hover:to-pink-500 shadow-2xl hover:shadow-purple-500/25 hover:scale-[1.05] transition-all flex items-center justify-center flex-shrink-0'
                        >
                            <IoMdSend className='text-white w-5 h-5 lg:w-6 lg:h-6' />
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}

export default MessageArea;