import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";
import toast, { Toaster } from "react-hot-toast"; // Added toast

function Home() {
  const [title, setTitle] = useState("");
  const [value, setVlaue] = useState("");
  const [serachParams, setsearchParams] = useSearchParams();
  const pasteId = serachParams.get("pasteId");
  const dispacth = useDispatch();
  const dispatch = useDispatch();
  const allPaste = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPaste.find((p) => p._id == pasteId);
      setTitle(paste.title);
      setVlaue(paste.content);
    }
  }, [pasteId]);

  function createPaste() {
    // Check if both title and content are filled
    if (!title.trim() || !value.trim()) {
      toast.error("Please fill both Title and Content!");
      return; // stop function if not filled
    }

    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
      toast.success("Paste updated successfully!");
    } else {
      //create
      dispatch(addToPastes(paste));
      toast.success("Paste created successfully!");
    }
    setTitle("");
    setVlaue("");
    setsearchParams({});
  }

  return (
    <div>
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-7 mb-6">
          <input
            className="flex-1 p-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none placeholder-gray-400"
            type="text"
            placeholder="Enter title here"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createPaste}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-2xl shadow-md transition-all duration-200"
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>
        </div>
        <div>
          <textarea
            className="w-full min-h-[300px] p-4 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none resize-none bg-black/20 text-white placeholder-gray-300"
            value={value}
            required
            placeholder="Enter content here"
            onChange={(e) => setVlaue(e.target.value)}
            rows={20}
          />
        </div>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default Home;
