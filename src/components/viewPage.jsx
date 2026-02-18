import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function ViewPage() {
  const { id } = useParams();

  const allPastes = useSelector((state) => state.paste.pastes);

  const paste = allPastes.find((p) => p._id === id);

  return (
    <div>
     <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-800 p-6 flex justify-center items-start">
  <div className="max-w-4xl w-full bg-black/30 backdrop-blur-md rounded-3xl p-6 shadow-lg">
    <div className="flex flex-col gap-4 mb-6">
      <input
        className="p-3 rounded-2xl border border-gray-600 bg-black/40 text-white cursor-not-allowed focus:outline-none placeholder-gray-400"
        type="text"
        disabled
        placeholder="Enter title here"
        value={paste?.title || ""}
      />
      <textarea
        className="w-full min-h-[300px] p-4 rounded-2xl border border-gray-600 bg-black/40 text-white resize-none cursor-not-allowed focus:outline-none placeholder-gray-400"
        value={paste?.content || ""}
        disabled
        placeholder="Enter content here"
        rows={20}
      />
    </div>
  </div>
</div>


    </div>
  );
}

export default ViewPage;
