

import { updateProfile } from "firebase/auth";
import { useContext, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { AuthContext } from "../Provider/AuthProvider";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

  const handleUpdateProfile = () => {
    if (!name || !photoURL) {
      toast.error("Please fill in both fields");
      return;
    }

    updateProfile(user, {
      displayName: name,
      photoURL: photoURL,
    })
      .then(() => {
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#eef0e5] px-4 font-sora">
      <div className="bg-white p-6 md:p-10 rounded-[10px] shadow-lg w-full max-w-md">
        <h2 className="text-2xl md:text-3xl font-marcel font-semibold text-center text-[#004700] mb-5">
          My Profile
        </h2>

        <div className="flex flex-col items-center text-center">
          <img
            src={user?.photoURL || "https://i.ibb.co/G7c6T7T/default-avatar.png"}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-[#3CB371] mb-4"
          />
          <h3 className="text-xl font-semibold text-[#004700]">
            {user?.displayName || "No Name"}
          </h3>
          <p className="text-gray-600 mb-6">{user?.email}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Update Name</label>
            <input
              type="text"
              className="w-full input bg-[#eef0e5]"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Update Photo URL</label>
            <input
              type="text"
              className="w-full input bg-[#eef0e5]"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
            />
          </div>

          <button
            onClick={handleUpdateProfile}
            className="w-full py-3 font-semibold text-white rounded-[5px] bg-gradient-to-r from-[#004700] to-[#3CB371] hover:opacity-90 transition-all"
          >
            Update Profile
          </button>
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default MyProfile;

