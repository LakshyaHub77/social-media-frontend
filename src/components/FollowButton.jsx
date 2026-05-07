import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFollow } from '../redux/userSlice'
import axios from 'axios'
import { serverUrl } from '../App'

function FollowButton({targetUserId,tailwind,onFollowChange}) {


    const {following}=useSelector(state=>state.user)
const isFollowing=following.includes(targetUserId)
const dispatch=useDispatch()
const handleFollow=async()=>{
    try {
        
const result=await axios.get(`${serverUrl}/api/user/follow/${targetUserId}`,{withCredentials:true})
if(onFollowChange){
    onFollowChange()
}
console.log(result);

dispatch(toggleFollow(targetUserId))


    } catch (error) {
        console.log(error);
        
    }
}

  return (
    <button onClick={handleFollow} className={tailwind}> {isFollowing ? "Following" : "Follow"}  </button>
  )
}

export default FollowButton