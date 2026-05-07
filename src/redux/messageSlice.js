import { createSlice } from "@reduxjs/toolkit";



const messageSlice=createSlice({
name:"message",
initialState:{
selectedUser:[],
messages:[],
previousChatUsers:null
},

reducers:{
    setSelectedUser:(state,action)=>{
        state.selectedUser=action.payload
    },
    setMessages:(state,action)=>{
        state.messages=action.payload
    },
    setPrevChatUser:(state,action)=>{
        state.previousChatUsers=action.payload
    },
   
 
}


})

export const {setSelectedUser,setPrevChatUser,setMessages}=messageSlice.actions
export default messageSlice.reducer