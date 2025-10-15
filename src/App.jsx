import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, RefreshCw, X } from "lucide-react";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showImageModal, setShowImageModal] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/");
      const data = await res.json();
      setUser(data.results[0]);
    } catch (error) {
      console.error("Error fetching user:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="text-blue-600 text-xl font-semibold animate-pulse">
          Loading profile...
        </div>
      </div>
    );
  }

  if (!user) return null;

  const fullName = `${user.name.first} ${user.name.last}`;
  const location = `${user.location.city}, ${user.location.country}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <motion.div
        className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 w-full max-w-sm sm:max-w-md text-center relative z-10 border border-white/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.img
          src={user.picture.large}
          alt={fullName}
          className="w-32 h-32 rounded-full mx-auto border-4 border-blue-500 shadow-md object-cover cursor-pointer"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
          onClick={() => setShowImageModal(true)}
        />

        <h1 className="text-2xl font-bold text-gray-800 mt-4">{fullName}</h1>
        <p className="text-gray-500 capitalize">{user.gender}</p>

        <div className="mt-6 grid gap-4">
          <motion.div
            className="flex items-center gap-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-3 shadow-sm hover:shadow-md transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-blue-500/90 p-2 rounded-full text-white shadow-sm">
              <Mail className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-800 break-words">{user.email}</p>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-3 shadow-sm hover:shadow-md transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-green-500/90 p-2 rounded-full text-white shadow-sm">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-gray-800">{user.phone}</p>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-3 shadow-sm hover:shadow-md transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-purple-500/90 p-2 rounded-full text-white shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">Location</p>
              <p className="font-medium text-gray-800">{location}</p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* //untuk zoom foto prof*/}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-white/80 backdrop-blur-lg rounded-xl shadow-2xl p-4 border border-white/30"
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={user.picture.large}
                alt={fullName}
                className="rounded-lg w-72 h-72 object-cover shadow-lg"
              />
              <p className="text-center mt-3 text-gray-800 font-semibold">
                {fullName}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
