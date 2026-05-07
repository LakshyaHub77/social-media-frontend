import React, { useEffect } from 'react'
import { Navigate, Route ,Routes} from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import ForgotPassword from './pages/ForgotPassword'
import Home from './pages/Home'
import { useDispatch, useSelector } from 'react-redux'
import getCurrentUser from './hooks/getCurrentUser'
import getSuggestedUser from './hooks/getSuggestedUser'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Upload from './pages/upload'
import getAllPost from './hooks/GetAllPost'
import Loops from './pages/Loops'
import getAllLoops from './hooks/getAllLoops'
import Story from './pages/Story'
import getAllStories from './hooks/getAllStories'
import Messages from './pages/Messages'
import MessageArea from './pages/MessageArea'
import {io} from "socket.io-client"
import { setOnlineUsers, setSocket } from './redux/socketSlice'
import getFollowingList from './hooks/getFollowingList'
import getPrevChatUsers from './hooks/getPrevChatUser'
import Search from './pages/Search'
import getAllNotifications from './hooks/getAllNotifications'
import Notifications from './pages/Notifications'
import { setNotificationData } from './redux/userSlice'
export const serverUrl="https://social-media-backend-6fnh.onrender.com"
function App() {

  getCurrentUser()
  getSuggestedUser()
  getAllPost()
  getAllLoops()
  getAllStories()
  getFollowingList()
  getPrevChatUsers()
  getAllNotifications()
const {userData,notificationData}=useSelector(state=>state.user)
const {socket}=useSelector(state=>state.socket)
const dispatch=useDispatch()
useEffect(()=>{
  if(userData){
const socketIo = io(serverUrl, {
  withCredentials: true,
  query: {
    userId: userData._id
  }
})

dispatch(setSocket(socketIo))

socketIo.on('getOnlineUsers',(users)=>{
  dispatch(setOnlineUsers(users))
})



return ()=>socketIo.close()
  }else{
    if(socket){
      socket.close()
      dispatch(setSocket(null))
    }
  }
},[userData])


  socket?.on("newNotification",(noti)=>{
    dispatch(setNotificationData([...notificationData,noti]))
  })



  return (

<Routes>
  <Route path='/signup' element={!userData?<SignUp/>:<Navigate to={"/"}/>}></Route>
  <Route path='/signin' element={!userData?<SignIn/>:<Navigate to={"/"}/>}></Route>
  <Route path='/upload' element={userData?<Upload/>:<SignIn />}></Route>
  <Route path='/search' element={userData?<Search/>:<SignIn />}></Route>
  <Route path='/' element={userData?<Home/>:<SignIn />}></Route>
  <Route path='/editprofile' element={userData?<EditProfile/>:<SignIn />}></Route>
  <Route path='/messages' element={userData?<Messages/>:<SignIn />}></Route>
  <Route path='/messageArea/' element={userData?<MessageArea/>:<SignIn />}></Route>
  <Route path='/notifications/' element={userData?<Notifications/>:<SignIn />}></Route>
  <Route path='/profile/:userName' element={userData?<Profile/>:<SignIn />}></Route>
  <Route path='/story/:userName' element={userData?<Story />:<SignIn />}></Route>
  <Route path='/loops' element={userData?<Loops/>:<SignIn />}></Route>
  <Route path='/forgot-password' element={!userData?<ForgotPassword/>:<Navigate to={"/"}/>}></Route>
</Routes>


  )
}

export default App