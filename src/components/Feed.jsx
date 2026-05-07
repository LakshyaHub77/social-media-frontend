import React from 'react'
import logo2 from "../assets/logo2.png"
import { FaRegHeart } from "react-icons/fa";
import StoryCard from './StoryCard';
import Nav from './Nav';
import { useSelector } from 'react-redux';
import Post from './Post.jsx';
import { MdOutlineMessage } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function Feed() {
    const navigate=useNavigate()
const {userData}=useSelector(state=>state.user)
const {postData}=useSelector(state=>state.post)
const {storyList,currentUserStory}=useSelector(state=>state.story)
  const {notificationData}=useSelector(state=>state.user)



  return (
    <div className='md:w-[50%] w-full   bg-black min-h-[100vh] lg:h-[100vh] relative lg:overflow-y-auto'>
        <div className='w-full h-[100px] flex  items-center justify-between p-[20px] lg:hidden'>
            <img src={logo2} alt="" className='w-[80px]' />
            <div className='flex items-center justify-center gap-[10px]'>
       <div className='relative' onClick={()=>navigate("/notifications")}>
       <FaRegHeart className='text-[white] w-[25px] h-[25px]'/>
       
       {notificationData?.length>0 && notificationData.some((noti)=>
           noti.isRead===false ) && (<div className='w-[10px] h-[10px] bg-blue-600 rounded-full absolute top-0 right-0 '></div>)
        }
           </div>
        <MdOutlineMessage className='text-[white] w-[25px] h-[25px]' onClick={()=>navigate("/messages")} />

            </div>
        </div>
        
        <div className='flex w-full overflow-auto gap-[10px] items-center p-[20px]'>
<StoryCard userName={"yours story"} ProfileImage={userData?.profileImage} story={currentUserStory}/>
{storyList?.map((story,index)=> (
    
     <StoryCard key={index} userName={story?.author?.userName} ProfileImage={story?.author?.profileImage} story={story}/>





))}


        </div>


<div className='w-full min-h-[100vh] flex flex-col items-center gap-[20px] p-[10px] pt-[40px] bg-white rounded-t-[60px] relative pb-[120px]'>
        <Nav/>
{postData?.map((post,index)=>{
    return(
    <Post post={post} key={index}/>
    
)})}


        </div>
        </div>
  )
}

export default Feed