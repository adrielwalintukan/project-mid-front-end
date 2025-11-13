import React from 'react';

const ProfileCard = ({ user }) => {
  if (!user) {
    return (
      <div className="w-full max-w-sm h-64 bg-gray-700/50 animate-pulse rounded-3xl"></div>
    );
  }

  return (
    <div className="w-full max-w-sm p-8 bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20">
      <img
        src={user.foto}
        alt="Foto Profil"
        className="w-36 h-36 rounded-full mx-auto mb-6 border-4 border-cyan-400 object-cover shadow-lg"
      />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">{user.nama}</h1>
        <p className="text-gray-300">
          <strong>Age:</strong> {user.umur}
        </p>
        <p className="text-gray-300">
          <strong>Born:</strong> {user.tanggal_lahir}
        </p>
      </div>
    </div>
  );
};

export default ProfileCard;