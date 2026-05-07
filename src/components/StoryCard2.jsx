import React, { useState, useEffect, useRef } from "react";
import defImg from "../assets/default.webp";
import { useSelector } from "react-redux";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import Video from "./Video";
import { FaEye } from "react-icons/fa";

function StoryCard2() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [viewersOpen, setViewersOpen] = useState(false);
  const viewersRef = useRef(null);

  const { storyData } = useSelector((state) => state.story);
  const { userData } = useSelector((state) => state.user);

  // Story progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          navigate(`/`);
          return 100;
        }
        return prev + 1;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [navigate]);

  // Close viewers overlay on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (viewersRef.current && !viewersRef.current.contains(e.target)) {
        setViewersOpen(false);
      }
    };
    if (viewersOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [viewersOpen]);

  // Filter viewers
  const filteredViewers = storyData?.viewers?.filter(
    (viewer) => viewer._id !== userData?._id
  );

  return (
    <div className="w-full max-w-[500px] h-[100vh] border-x-2 border-gray-800 pt-[10px] relative flex flex-col justify-center">
      {/* Top bar */}
      <div className="flex items-center gap-[10px] absolute top-[20px] px-[10px] z-20">
        <IoMdArrowRoundBack
          onClick={() => navigate(`/`)}
          className="text-white w-[25px] cursor-pointer h-[25px]"
        />
        <div className="w-[30px] h-[30px] md:w-[40px] md:h-[40px] border-2 border-black rounded-full cursor-pointer overflow-hidden">
          <img
            src={storyData?.author?.profileImage || defImg}
            alt=""
            className="w-full object-cover"
          />
        </div>
        <div className="text-white w-[150px] font-semibold truncate">
          {storyData?.author?.userName}
        </div>
      </div>

      {/* Story media */}
      <div className="w-full h-[90vh] flex items-center justify-center relative">
        {storyData?.mediaType === "image" && (
          <img
            src={storyData.media}
            className="w-[80%] rounded-2xl object-cover"
            alt=""
          />
        )}
        {storyData?.mediaType === "video" && <Video media={storyData.media} />}

        {/* Viewers overlay */}
        {viewersOpen && (
          <div
            ref={viewersRef}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-black bg-opacity-70 rounded-2xl p-4 flex flex-col gap-3 z-20"
          >
            <h2 className="text-white font-semibold text-lg">Viewers</h2>
            <div className="flex gap-3 overflow-x-auto py-2">
              {filteredViewers?.map((viewer) => (
                <div
                  key={viewer._id}
                  className="flex flex-col items-center flex-shrink-0 cursor-pointer w-[60px]"
                >
                  <div className="w-12 h-12 border-2 border-white rounded-full overflow-hidden mb-1">
                    <img
                      src={viewer.profileImage || defImg}
                      alt={viewer.userName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-white text-xs truncate text-center">
                    {viewer.userName}
                  </span>
                </div>
              ))}
              {filteredViewers?.length === 0 && (
                <div className="text-gray-300 text-center w-full">
                  No viewers yet
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="absolute top-[10px] bottom-0 w-full h-[5px] bg-gray-900 z-10">
        <div
          className="h-full transition-all duration-200 ease-linear bg-white"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Eye icon */}
      {storyData?.author?._id === userData?._id && (
        <div className="absolute bottom-4 left-4 flex items-center gap-[5px] z-20">
          <div
            className="flex items-center gap-[5px] cursor-pointer text-white"
            onClick={() => setViewersOpen(true)}
          >
            <FaEye />
            {filteredViewers?.length || 0}
          </div>
        </div>
      )}
    </div>
  );
}

export default StoryCard2;