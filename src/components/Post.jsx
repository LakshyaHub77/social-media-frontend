import React, { useEffect, useState } from "react";
import defImg from "../assets/default.webp";
import Video from "./Video";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { MdOutlineComment } from "react-icons/md";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { IoSendSharp } from "react-icons/io5";
import axios from "axios";
import { serverUrl } from "../App";
import { setPostData } from "../redux/postSlice";
import { setUserData } from "../redux/userSlice";
import FollowButton from "./FollowButton";
import { useNavigate } from 'react-router-dom';

function Post({ post }) {
  const { userData } = useSelector((state) => state.user);
  const { postData } = useSelector((state) => state.post);
  const { socket } = useSelector((state) => state.socket);
  const [showComment, setShowComment] = useState(false);
  const [message, setMessage] = useState("");
  const [isLiked, setIsLiked] = useState(post.likes.includes(userData._id));
  const [isSaved, setIsSaved] = useState(userData.saved.includes(post._id));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLike = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/post/like/${post._id}`, {
        withCredentials: true,
      });
      const updatedPost = result.data;
      const updatedPosts = postData.map((p) =>
        p._id == post._id ? updatedPost : p,
      );
      dispatch(setPostData(updatedPosts));
      setIsLiked(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async () => {
    if (!message.trim()) return;
    try {
      const result = await axios.post(
        `${serverUrl}/api/post/comment/${post._id}`,
        { message },
        { withCredentials: true },
      );
      const updatedPost = result.data;
      const updatedPosts = postData.map((p) =>
        p._id == post._id ? updatedPost : p,
      );
      dispatch(setPostData(updatedPosts));
      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSaved = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/post/saved/${post._id}`,
        { withCredentials: true },
      );
      dispatch(setUserData(result.data));
      setIsSaved(!isSaved);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const handleLikedPost = (updatedData) => {
      const updatedPosts = postData.map((p) =>
        p._id == updatedData.postId ? { ...p, likes: updatedData.likes } : p,
      );
      dispatch(setPostData(updatedPosts));
    };

    const handleCommentedPost = (updatedData) => {
      const updatedPosts = postData.map((p) =>
        p._id == updatedData.postId ? { ...p, comments: updatedData.comments } : p,
      );
      dispatch(setPostData(updatedPosts));
    };

    socket?.on("likedPost", handleLikedPost);
    socket?.on("commentedPost", handleCommentedPost);

    return () => {
      socket?.off("likedPost", handleLikedPost);
      socket?.off("commentedPost", handleCommentedPost);
    };
  }, [socket, postData, dispatch]);

  return (
    <div className="w-full max-w-2xl mx-auto group bg-white/80 backdrop-blur-xl shadow-2xl hover:shadow-3xl shadow-black/20 border border-white/20 hover:border-gray-200/50 rounded-3xl p-6 lg:p-8 transition-all duration-300 hover:-translate-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200/50">
        <div 
          className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 rounded-2xl bg-gradient-to-r from-white/50 to-white/30 backdrop-blur-sm hover:bg-white/70 cursor-pointer transition-all group/header hover:scale-[1.02]"
          onClick={() => navigate(`/profile/${post?.author?.userName}`)}
        >
          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl overflow-hidden ring-2 ring-white/50 shadow-lg">
            <img
              src={post.author?.profileImage || defImg}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xl lg:text-2xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text truncate">
              {post.author?.userName}
            </div>
          </div>
        </div>
        
        {userData._id != post.author._id && (
          <FollowButton
            tailwind="px-4 py-2 lg:px-6 lg:py-3 w-24 lg:w-32 h-10 lg:h-12 bg-gradient-to-r from-black to-gray-900 hover:from-gray-900 hover:to-black text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-black/25 transition-all text-sm lg:text-base flex-shrink-0"
            targetUserId={post.author._id}
          />
        )}
      </div>

      {/* Media */}
      <div className="w-full aspect-video mb-8 rounded-3xl overflow-hidden shadow-2xl group/media hover:brightness-105 transition-all">
        {post.mediaType == "image" && (
          <img
            src={post.media}
            className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
            alt=""
          />
        )}
        {post.mediaType == "video" && (
          <Video media={post.media} />
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200/30">
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            onClick={handleLike}
            className="group/like p-3 lg:p-4 rounded-2xl bg-white/20 hover:bg-red-500/20 backdrop-blur-sm transition-all flex items-center gap-2 hover:scale-110"
          >
            {!isLiked ? (
              <FaRegHeart className="w-6 h-6 lg:w-7 lg:h-7 text-gray-700 group-hover/like:text-red-500" />
            ) : (
              <FaHeart className="w-6 h-6 lg:w-7 lg:h-7 text-red-500 animate-ping" />
            )}
            <span className="font-bold text-lg lg:text-xl">{post.likes.length}</span>
          </button>
          
          <button
            onClick={() => setShowComment((prev) => !prev)}
            className="group/comment p-3 lg:p-4 rounded-2xl bg-white/20 hover:bg-blue-500/20 backdrop-blur-sm transition-all flex items-center gap-2 hover:scale-110"
          >
            <MdOutlineComment className="w-6 h-6 lg:w-7 lg:h-7 text-gray-700 group-hover/comment:text-blue-500" />
            <span className="font-bold text-lg lg:text-xl">{post.comments.length}</span>
          </button>
        </div>

        <button
          onClick={handleSaved}
          className="p-3 lg:p-4 rounded-2xl bg-white/20 hover:bg-yellow-500/20 backdrop-blur-sm transition-all hover:scale-110"
        >
          {!isSaved ? (
            <FaRegBookmark className="w-6 h-6 lg:w-7 lg:h-7 text-gray-700 hover:text-yellow-500" />
          ) : (
            <FaBookmark className="w-6 h-6 lg:w-7 lg:h-7 text-yellow-500" />
          )}
        </button>
      </div>

      {/* Caption */}
      {post.caption && (
        <div className="mb-8 px-1">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl overflow-hidden ring-2 ring-white/30 flex-shrink-0 mt-1">
              <img
                src={post.author?.profileImage || defImg}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-lg lg:text-xl font-black text-gray-900 pr-2 block">{post.author.userName}</span>
              <p className="text-base lg:text-lg text-gray-700 leading-relaxed line-clamp-3">{post.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComment && (
        <div className="space-y-4">
          {/* Add Comment */}
          <div className="flex items-center gap-3 p-4 lg:p-5 bg-gray-50/50 backdrop-blur-sm rounded-2xl border border-gray-200/50">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl overflow-hidden ring-2 ring-white/30">
              <img
                src={userData?.profileImage || defImg}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex gap-3 items-center bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200 hover:border-gray-300 transition-all">
              <input
                type="text"
                className="flex-1 outline-none text-sm lg:text-base placeholder-gray-500 bg-transparent"
                placeholder="Add a comment..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleComment()}
              />
              <button
                onClick={handleComment}
                className="text-blue-600 font-bold text-sm lg:text-base hover:text-blue-700 px-3 whitespace-nowrap"
                disabled={!message.trim()}
              >
                Post
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="max-h-96 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-gray-400/50 scrollbar-track-transparent">
            {post.comments?.slice(-3).map((com, index) => (
              <div key={com._id || index} className="flex gap-4 hover:bg-gray-50/50 p-4 rounded-xl transition-all">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl overflow-hidden ring-2 ring-white/30 flex-shrink-0">
                  <img
                    src={com.author?.profileImage || defImg}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-sm lg:text-base text-gray-900 truncate">{com.author?.userName}</span>
                    <span className="text-xs text-gray-500">· 2h</span>
                  </div>
                  <p className="text-sm lg:text-base text-gray-700 leading-relaxed">{com.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;