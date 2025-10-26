import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import { toast, ToastContainer } from "react-toastify";


const MyProfilePage = () => {
 const { user, setUser } = useContext(AuthContext);

  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [preview, setPreview] = useState(user?.photoURL || "");

  useEffect(() => {
    setPreview(photoURL);
  }, [photoURL]);

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    if (!name || !photoURL) {
      toast.error("Please fill in both fields");
      return;
    }

    updateProfile(user, {
      displayName: name,
      photoURL: photoURL,
    })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photoURL });
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="flex justify-center mt-15 items-center py-10 bg-[#eef0e5] px-4 font-sora">
      <div className="card bg-[#f5f5f5] w-full max-w-md shrink-0 shadow-2xl">
        <form onSubmit={handleUpdateProfile} className="card-body">
          <h2 className="text-2xl font-marcel font-semibold text-center mb-5">
            My Profile
          </h2>

          {/* Profile Photo Preview */}
          <div className="flex justify-center mb-4">
            <img
              src={preview || "https://i.ibb.co/G7c6T7T/default-avatar.png"}
              alt="Profile Preview"
              className="w-28 h-28 rounded-full object-cover border-4 border-[#3CB371]"
            />
          </div>

          <fieldset className="fieldset space-y-4">
            <div>
              <label className="label">Name</label>
              <input
                type="text"
                className="input bg-[#eef0e5] w-full"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Your Name"
              />
            </div>

            <div>
              <label className="label">Photo URL</label>
              <input
                type="text"
                className="input bg-[#eef0e5] w-full"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="Enter Your Photo URL"
              />
            </div>

            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="input bg-[#eef0e5] w-full"
                value={user?.email || ""}
                disabled
              />
            </div>

            <button
              type="submit"
              className="btn bg-gradient-to-r from-[#004700] to-[#3CB371] text-white font-semibold mt-4 w-full"
            >
              Update Profile
            </button>
          </fieldset>

          <ToastContainer autoClose={2000} />
        </form>
      </div>
    </div>
  )
}

export default MyProfilePage
