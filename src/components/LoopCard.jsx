import { useEffect, useRef, useState } from 'react'
import { IoSendSharp, IoVolumeHigh } from "react-icons/io5";
import { FaVolumeXmark } from "react-icons/fa6";
import defImg from "../assets/default.webp"
import FollowButton from './FollowButton';
import { useNavigate } from 'react-router-dom';
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { MdOutlineComment } from "react-icons/md";
import axios from 'axios';
import { serverUrl } from '../App';
import { setLoopData } from '../redux/loopSlice';








function LoopCard({loop}) {
  const navigate=useNavigate()
const commentRef=useRef()
const [isPlaying,setIsPlaying]=useState(true)

const [isMuted,setIsMuted]=useState(false)
const [progress,setProgress]=useState(0)
const {userData}=useSelector(state=>state.user)
const {loopData}=useSelector(state=>state.loop)
const [message,setMessage]=useState("")
const [showHeart,setShowHeart]=useState(false)
const [showComment,setShowComment]=useState(false)
const dispatch=useDispatch()
const videoRef=useRef()


const {socket}=useSelector(state=>state.socket)



const handleTimeUpdate=()=>{

const video=videoRef.current
if(video){
  const percent= (video.currentTime/video.duration)*100
  setProgress(percent)

}
else{
  setProgress(0)
}


}


const handleClick=()=>{
if(isPlaying){
    videoRef.current.pause()
    setIsPlaying(false)
}else{
videoRef.current.play()
    setIsPlaying(true)
}

}

useEffect(()=>{
const handleClickOutside=(e)=>{

  
  if
  ( 
    
    commentRef.current && !commentRef.current.contains(e.target)
  )
  {
    setShowComment(false)
  }
  
  
  
}



if(showComment){
document.addEventListener("mousedown",handleClickOutside)
}else{
document.removeEventListener("mousedown",handleClickOutside)
}
},[showComment])

useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{
const video=videoRef.current
if(entry.isIntersecting){
  video.play()
    setIsPlaying(true)
}else{
  video.pause()
    setIsPlaying(false)
}    
  },{threshold:0.6})

if(videoRef.current){
  observer.observe(videoRef.current)
}
return ()=>{
  if(videoRef.current){
    observer.unobserve(videoRef.current)
  }
}
},[])

const handleLike=async()=>{
    try {
        

const result=await axios.get(`${serverUrl}/api/loop/like/${loop._id}`,{withCredentials:true})

const updatedLoop=result.data

const updatedLoops=loopData.map(l=>l._id==loop._id?updatedLoop:l)
dispatch(setLoopData(updatedLoops))


    } catch (error) {
      console.log(error);
        
    }
}


const handleComment=async()=>{
  
    try {
        

const result=await axios.post(`${serverUrl}/api/loop/comment/${loop._id}`,{message},{withCredentials:true})

const updatedLoop=result.data

const updatedLoops=loopData.map(l=>l._id==loop._id?updatedLoop:l)

dispatch(setLoopData(updatedLoops))
setMessage("")


    } catch (error) {
      console.log(error);
        
    }
}


const handleLikeOnDoubleClick=()=>{
  setShowHeart(true)
  setTimeout(()=>setShowHeart(false),6000)
  {!loop.likes?.includes(userData._id) ? handleLike() : null}
}


  useEffect(() => {
    socket?.on("likedLoop", (updatedData) => {
      const updatedloops = loopData.map((p) =>
        p._id == updatedData.loopId ? { ...p, likes: updatedData.likes } : p,
      );
      dispatch(setLoopData(updatedloops))
    });
        socket?.on("likedComment", (updatedData) => {
      const updatedComents = loopData.map((p) =>
        p._id == updatedData.loopId ? { ...p, comments: updatedData.comments } : p,
      );
      dispatch(setLoopData(updatedComents))
    });

    return ()=>{socket.off("likedComment")
    socket.off("likedLoop")}

  }, [socket,loopData,dispatch]);















  return (
    <div className='w-full lg:w-[480px] h-[100vh] flex items-center justify-center border-l-2 border-r-2 overflow-hidden border-gray-800 relative'>
{showHeart &&
<div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 heart-animation z-50'>
 <FaHeart className='w-[100px] h-[100px] drop-shadow-2xl text-white'/>

</div>


}

<div ref={commentRef} className={`absolute  z-[200] bottom-0 w-full h-[500px] p-[10px] rounded-t-4xl bg-[#0e1317] left-0 transition-all duration-300 ease-in-out ${showComment ? 'translate-y-0' : 'translate-y-full'}`}>
  <h1 className='text-white text-[20px] text-center font-semibold'>Comments</h1>




<div className='w-full h-[350px] overflow-y-auto flex flex-col gap-[20px]'>
{loop.comments.length==0 &&

<div className='text-center text-white text-[20px] font-semibold mt-[50px] '>No Comments</div>

}
{loop.comments?.map((com,index)=>{
  return <div className='w-full mt-[10px] flex flex-col gap-[5px] border-b-[1px] border-gray-800 justify-center pb-[10px] '>

<div className='flex justify-start items-center gap-[10px] md:gap-[20px]' >

   <div className='w-[30px] h-[30px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
        <img src={com.author?.profileImage || defImg} alt="" className='w-full object-cover'/>

    </div>

    <div className='text-black w-[150px] text-white font-semibold truncate'>{com.author?.userName}

    </div>

    </div>
<div className='text-white pl-[60px]'>{com.message}</div>

</div>

})}
</div>




<div className='w-full fixed bottom-0 h-[80px] flex items-center justify-between px-[20px] py-[20px]'>

<div className='w-[40px] h-[40px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden'>
        <img src={loop.author?.profileImage || defImg} alt="" className='w-full object-cover'/>

    </div>
         <input type="text" name="" id="" className='px-[10px] border-b-2 border-b-gray-500 w-[90%] outline-none h-[40px] text-white' placeholder='Write Comment' value={message} onChange={(e)=>setMessage(e.target.value)}/>     
         {message &&
         
                  <button className='absolute right-[20px] cursor-pointer' onClick={handleComment}><IoSendSharp className='w-[25px] text-white h-[25px] '/></button>  

         }

</div>
</div>





    <video ref={videoRef} autoPlay muted={isMuted} loop src={loop?.media} className='w-full max-h-[100vh] 'onClick={handleClick} onTimeUpdate={handleTimeUpdate} onDoubleClick={handleLikeOnDoubleClick}/>


      <div className='absolute top-[20px] right-[20px] z-200' onClick={()=>setIsMuted(prev=>!prev)}>

{!isMuted?
 <IoVolumeHigh className='w-[20px] h-[20px] text-white font-semibold'/> :<FaVolumeXmark className='w-[20px] h-[20px] text-white font-semibold'/>
 
}


      </div>

<div className='absolute bottom-0  w-full h-[5px] bg-gray-900 '>

  <div className='w-[200px] h-full transition-all duration-200 ease-linear bg-white' style={{width:`${progress}%`}}></div>

</div>


<div className='w-full absolute h-[100px] bottom-[10px] p-[10px] flex flex-col gap-[10px]'>

<div className='flex items-center gap-[5px] ' >

   <div className='w-[30px] h-[30px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden' onClick={()=>navigate(`/profile/${loop?.author?.userName}`)}>
        <img src={loop.author?.profileImage || defImg} alt="" className='w-full object-cover'/>

    </div>

    <div className='text-white w-[100px] font-semibold truncate'>{loop.author?.userName}

    </div>
<FollowButton targetUserId={loop.author?._id} tailwind={"px-[10px] py-[5px] text-white border-2 text-[14px] rounded-2xl border-white"}/>
    </div>

<div className='text-white '>
{loop.caption}

</div>
<div className='absolute right-0  flex flex-col gap-[20px] text-white bottom-[150px] justify-center px-[10px] '>
<div className='flex flex-col items-center cursor-pointer'>
  <div onClick={handleLike}>
    {!loop.likes.includes(userData._id) && <FaRegHeart className='w-[25px] h-[25px] cursor-pointer'/>}
    {loop.likes.includes(userData._id) && <FaHeart className='w-[25px] h-[25px] cursor-pointer text-red-600'/>}

  </div>
  <div className=''>
    {loop.likes.length}
  </div>
</div>
<div className='flex flex-col items-center cursor-pointer' onClick={()=>setShowComment(true)}>
<div ><MdOutlineComment className='w-[25px] h-[25px] cursor-pointer'/></div>
<div>{loop.comments.length}</div>
</div>
</div>
</div>


      </div>
  )
}

export default LoopCard