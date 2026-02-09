import React, { useState } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file)); // Show preview before uploading
  };

  const handleSave = async () => {
    const formData = new FormData();
    formData.append("userId", user.id || user._id);
    formData.append("name", newName);
    if (selectedFile) {
      formData.append("profilePic", selectedFile);
    }

    try {
      const res = await axios.put("http://localhost:5000/api/auth/update", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      // Update LocalStorage and state
      localStorage.setItem("user", JSON.stringify(res.data));
      setUser(res.data);
      setIsEditing(false);
      setSelectedFile(null);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-20 px-6">
      <div className="max-w-xl mx-auto bg-white rounded-[3rem] p-12 shadow-sm border border-gray-100">
        <div className="flex flex-col items-center gap-8">
          
          {/* IMAGE SECTION */}
          <div className="relative group">
            <img 
              src={preview || user.profilePic || `https://ui-avatars.com/api/?name=${user.name}&background=064E3B&color=fff`} 
              className="w-40 h-40 rounded-full object-cover border-4 border-[#FDFBF7] shadow-lg"
              alt="Profile"
            />
            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-[#064E3B] p-3 rounded-full cursor-pointer shadow-lg hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
            )}
          </div>

          {/* DETAILS SECTION */}
          <div className="w-full text-center">
            {isEditing ? (
              <div className="space-y-6">
                <div className="text-left">
                  <label className="text-[10px] font-black uppercase text-gray-400 block mb-2">Display Name</label>
                  <input 
                    className="w-full text-xl font-bold text-[#064E3B] border-b-2 border-[#064E3B] py-2 outline-none"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                </div>
                <div className="flex gap-4">
                  <button onClick={handleSave} className="flex-1 bg-[#064E3B] text-white py-4 rounded-2xl font-black">Save Changes</button>
                  <button onClick={() => { setIsEditing(false); setPreview(null); }} className="flex-1 bg-gray-100 text-gray-500 py-4 rounded-2xl font-black">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-4xl font-black text-[#064E3B] mb-2">{user.name}</h1>
                <p className="text-gray-400 font-medium mb-8 uppercase tracking-widest text-xs">{user.email}</p>
                <button 
                  onClick={() => setIsEditing(true)}
                  className="w-full border-2 border-[#064E3B] text-[#064E3B] py-4 rounded-2xl font-black hover:bg-[#064E3B] hover:text-white transition-all"
                >
                  Settings
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}