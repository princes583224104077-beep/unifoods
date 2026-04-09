import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Please login to view profile.</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-pink-50 py-12">
      <div className="container mx-auto p-6 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4">Your Profile</h1>
        <p className="mb-2"><strong>Name:</strong> {user.name}</p>
        <p className="mb-2"><strong>Email:</strong> {user.email}</p>
        <p className="mb-2"><strong>Reward Points:</strong> {user.points || 0}</p>
        <p className="mb-2"><strong>Badges:</strong> {user.badges ? user.badges.join(', ') : 'No badges yet'}</p>
      </div>
    </div>
  );
};

export default Profile;
