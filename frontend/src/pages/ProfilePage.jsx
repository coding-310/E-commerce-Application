import { authStore } from "../store/authStore";
import { FaCamera } from "react-icons/fa";

const ProfilePage = () => {
  const { authUser, updateProfile, signOut } = authStore();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      console.log(file);
      try {
        await updateProfile({ profile: reader.result });
      } catch (error) {
        console.log("update profile error", error);
      }
    };
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-yellow-300 to-gray-100">
      <div className="relative w-full bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <img
              src={authUser.profile}
              alt={authUser.userName}
              className="w-32 h-32 rounded-full border-4 border-blue-400 shadow-lg object-cover"
            />
            <label
              htmlFor="profile-upload"
              className="absolute bottom-2 right-2 bg-gray-400 p-2 rounded-full shadow hover:bg-blue-100 transition cursor-pointer"
            >
              <FaCamera className="text-blue-500 text-lg" />
              <input
                type="file"
                id="profile-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
            </label>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-black mb-1">
          {authUser.userName}
        </h2>
        <p className="text-gray-800 mb-6">{authUser.eMail}</p>
        <div>
          <button
            className="w-20 bg-blue-500 text-center text-white rounded-md p-1"
            onClick={signOut}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
