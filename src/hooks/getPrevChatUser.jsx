import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { setFollowing, setUserData } from '../redux/userSlice'
import { setCurrentUserStory } from '../redux/storySlice.js'
import { setPrevChatUser } from '../redux/messageSlice.js'

function getPrevChatUsers() {
const dispatch=useDispatch()
const {storyData}=useSelector(state=>state.story)
const {messages}=useSelector(state=>state.message)
useEffect(()=>{
const fetchUser=async()=>{
try {
    const result=await axios.get(`${serverUrl}/api/message/prevChats`,{withCredentials:true})
    dispatch(setPrevChatUser(result.data))
    console.log('====================================');
  console.log(result.data);
    console.log('====================================');
  
    
} catch (error) {
    console.log(error);
    
}

}
fetchUser()
},[messages])



}

export default getPrevChatUsers