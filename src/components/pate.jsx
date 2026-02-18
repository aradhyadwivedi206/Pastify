import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { removeToPastes } from "../redux/pasteSlice";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { PencilIcon, EyeIcon, ClipboardIcon, TrashIcon, ShareIcon } from "@heroicons/react/24/solid";
import { useWebShare } from "react-use-web-share";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  EmailShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  EmailIcon,
} from "react-share";


function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  function handelDelete(pasteId) {
    dispatch(removeToPastes(pasteId));
  }
  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-800 p-6">
  <div className="max-w-4xl mx-auto">
    {/* Search Input */}
    <input
      className="w-full p-3 rounded-2xl border border-gray-600 focus:ring-2 focus:ring-indigo-400 focus:outline-none placeholder-gray-400 mb-6 shadow-sm bg-black/30 text-white"
      type="search"
      placeholder="Search here"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />

    {/* Paste Cards */}
    <div className="flex flex-col gap-6">
      {filteredData.length > 0 &&
        filteredData.map((paste) => (
          <div
            key={paste._id}
            className="bg-white/10 backdrop-blur-md border border-gray-700 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Title */}
            <div className="font-bold text-xl text-white px-4 py-3 border-b border-gray-700 flex-shrink-0">
              {paste.title}
            </div>

            {/* Content Preview */}
            <div className="text-gray-200 px-4 py-3 whitespace-pre-wrap leading-relaxed bg-white/5 max-h-24 overflow-hidden text-ellipsis">
              {paste.content}
            </div>

            {/* Buttons */}
            <div className="flex flex-row gap-6 px-4 py-3 border-t border-gray-700 bg-white/5 flex-nowrap items-center justify-start">
              {/* Edit */}
              <div className="relative group">
                <a href={`/?pasteId=${paste?._id}`}>
                  <PencilIcon className="w-6 h-6 text-black hover:text-indigo-600 transition-transform transform hover:scale-110" />
                </a>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                  Edit
                </span>
              </div>

              {/* View */}
              <div className="relative group">
                <Link to={`/pastes/${paste?._id}`}>
                  <EyeIcon className="w-6 h-6 text-black hover:text-green-600 transition-transform transform hover:scale-110" />
                </Link>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                  View
                </span>
              </div>

              {/* Copy */}
              <div className="relative group">
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(paste?.content || "");
                      toast.success("Copied to clipboard");
                    } catch (err) {
                      toast.error("Failed to copy");
                    }
                  }}
                >
                  <ClipboardIcon className="w-6 h-6 text-black hover:text-blue-600 transition-transform transform hover:scale-110" />
                </button>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                  Copy
                </span>
              </div>

              {/* Share */}
             {/* Share */}
<div className="relative group">
  {/* Main Share Icon */}
  <ShareIcon className="w-6 h-6 text-black hover:text-purple-600 transition-transform transform hover:scale-110 cursor-pointer" />

  {/* Tooltip */}
  <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
    Share
  </span>

  {/* Social share options (appear on hover) */}
  <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 flex gap-2 transition-opacity">
    <FacebookShareButton  url={window.location.origin} 
      quote={`${paste.title}\n\n${paste.content}`}
    >
      <FacebookIcon size={24} round />
    </FacebookShareButton>
    <TwitterShareButton  url={window.location.origin} 
      quote={`${paste.title}\n\n${paste.content}`}
    >
      <TwitterIcon size={24} round />
    </TwitterShareButton>
    <WhatsappShareButton  url={window.location.origin} 
      quote={`${paste.title}\n\n${paste.content}`}
    >
      <WhatsappIcon size={24} round />
    </WhatsappShareButton>
    <EmailShareButton ubject={paste.title}
      body={paste.content + "\n\nLink: " + window.location.origin}
      url={window.location.origin}
    >
      <EmailIcon size={24} round />
    </EmailShareButton>
  </div>
</div>


              {/* Delete */}
              <div className="relative group">
                <button onClick={() => handelDelete(paste._id)}>
                  <TrashIcon className="w-6 h-6 text-black hover:text-red-600 transition-transform transform hover:scale-110" />
                </button>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                  Delete
                </span>
              </div>
            </div>

            {/* Date */}
            <div className="text-gray-400 text-sm mt-2 px-4 pb-4">
              {new Date(paste.createdAt).toLocaleString()}
            </div>
          </div>
        ))}
    </div>
  </div>
  <Toaster />
</div>

  );
}

export default Paste;
