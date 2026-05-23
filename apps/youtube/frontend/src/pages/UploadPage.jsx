import React, { useState } from "react";
import { FaCloudUploadAlt, FaGlobe, FaLock } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import { showCustomAlert } from "../component/CustomAlert";
import { setChannelData } from "../redux/userSlice";
import { setAllVideoData } from "../redux/contentSlice";

const UploadPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { channelData, userData } = useSelector((state) => state.user);
  const { allVideoData } = useSelector((state) => state.content);

  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [loading, setLoading] = useState(false);

  const handleVideoChange = (e) => setVideoFile(e.target.files[0]);
  const handleThumbnailChange = (e) => setThumbnail(e.target.files[0]);

  const handlePublish = async () => {
    if (!videoFile || !thumbnail || !title) {
      showCustomAlert("Video, thumbnail and title are required!");
      return;
    }

    const formData = new FormData();
    formData.append("video", videoFile);
    formData.append("thumbnail", thumbnail);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("tags", JSON.stringify(tags.split(",").map((tag) => tag.trim())));
    
    // Use channelData._id if available, otherwise use a fallback ID
    const channelId = channelData?._id || "65e7d5f5e5f5e5f5e5f5e5f5";
    formData.append("channel", channelId);
    formData.append("visibility", visibility);

    setLoading(true);
    try {
      const result = await axios.post(`${serverUrl}/api/content/upload-video`, formData, {
        withCredentials: true,
      });

      dispatch(setAllVideoData([...allVideoData, result.data.video]));
      
      const updatedChannel = {
        ...channelData,
        videos: [...(channelData.videos || []), result.data.video],
      };
      dispatch(setChannelData(updatedChannel));

      showCustomAlert("Video Uploaded Successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      showCustomAlert(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-white flex flex-col items-center pt-10 px-4">
      <div className="w-full max-w-4xl bg-[#1f1f1f] rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <FaCloudUploadAlt className="text-3xl text-blue-500" />
          <h1 className="text-2xl font-bold">Upload Video</h1>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side: Uploads */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Video File</label>
              <div className="relative group">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoChange}
                  className="w-full p-4 rounded-xl bg-[#0f0f0f] border-2 border-dashed border-gray-700 hover:border-blue-500 transition-colors cursor-pointer text-sm"
                />
                {!videoFile && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-gray-500">
                    <FaCloudUploadAlt className="text-2xl mb-1" />
                    <span>Select video</span>
                  </div>
                )}
                {videoFile && (
                  <div className="absolute inset-0 bg-[#0f0f0f] flex items-center px-4 pointer-events-none truncate text-blue-400 font-medium">
                    {videoFile.name}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Thumbnail</label>
              <div
                onClick={() => document.getElementById("thumb-input").click()}
                className="w-full aspect-video rounded-xl bg-[#0f0f0f] border-2 border-dashed border-gray-700 hover:border-blue-500 transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden"
              >
                {thumbnail ? (
                  <img
                    src={URL.createObjectURL(thumbnail)}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <FaCloudUploadAlt className="text-2xl text-gray-500 mb-2" />
                    <span className="text-sm text-gray-500 text-center px-4">Click to upload thumbnail image</span>
                  </>
                )}
              </div>
              <input
                id="thumb-input"
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Title</label>
              <input
                type="text"
                placeholder="Give your video a catchy title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#0f0f0f] border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Description</label>
              <textarea
                placeholder="What is this video about?"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#0f0f0f] border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="vlog, gaming, tutorial..."
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#0f0f0f] border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Visibility</label>
              <div className="flex gap-4">
                <button
                  onClick={() => setVisibility("public")}
                  className={`flex-1 p-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                    visibility === "public"
                      ? "bg-blue-600/20 border-blue-500 text-blue-400"
                      : "bg-[#0f0f0f] border-gray-700 text-gray-500 hover:border-gray-500"
                  }`}
                >
                  <FaGlobe />
                  <span>Public</span>
                </button>
                <button
                  onClick={() => setVisibility("private")}
                  className={`flex-1 p-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                    visibility === "private"
                      ? "bg-purple-600/20 border-purple-500 text-purple-400"
                      : "bg-[#0f0f0f] border-gray-700 text-gray-500 hover:border-gray-500"
                  }`}
                >
                  <FaLock />
                  <span>Private</span>
                </button>
              </div>
              {visibility === "private" && (
                <p className="text-[10px] text-purple-400/80 mt-2 px-1 italic">
                  * Private videos can only be accessed by entering your channel name: <b>{channelData?.name}</b>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 bg-[#1a1a1a] border-t border-gray-800 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            {loading && "Your video is being processed..."}
          </div>
          <button
            onClick={handlePublish}
            disabled={loading}
            className="px-10 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-xl font-bold transition-all transform active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-600/20"
          >
            {loading ? <ClipLoader size={20} color="white" /> : "Publish Video"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
