import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, onSnapshot, serverTimestamp, getDoc } from 'firebase/firestore';

// --- Firebase Configuration ---
// These global variables are provided by the environment.
const firebaseConfig = typeof __firebase_config !== 'undefined' 
    ? JSON.parse(__firebase_config) 
    : {};
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

// --- Helper Functions for Fake Data Generation ---
const firstNames = ["Alex", "Jordan", "Taylor", "Casey", "Riley", "Jamie", "Morgan", "Skyler"];
const lastNames = ["Smith", "Jones", "Williams", "Brown", "Davis", "Miller", "Wilson", "Moore"];

const generateRandomName = () => {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
};

const generateRandomMobile = () => {
  return `(555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`;
};

const generateAvatarUrl = (name) => {
    const initials = name.split(' ').map(n => n[0]).join('');
    return `https://placehold.co/100x100/1a202c/76e4e3?text=${initials}`;
};

// --- SVG Icon Components ---
const UserIcon = () => (
  <svg className="w-5 h-5 mr-2 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5 mr-2 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
);


// --- Main App Component ---
export default function User() {
  const [userId, setUserId] = useState(null);
  const [userList, setUserList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!firebaseConfig || Object.keys(firebaseConfig).length === 0) {
        setError("Firebase configuration is missing.");
        setLoading(false);
        return;
    }

    let db;
    let dbUnsubscribe = null;

    try {
      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      db = getFirestore(app);

      const authUnsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          setUserId(user.uid);
          const userDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'users', user.uid);

          // Check if user document already exists
          const docSnap = await getDoc(userDocRef);
          if (!docSnap.exists()) {
            // If user is new, generate and save their profile data
            const name = generateRandomName();
            const mobile = generateRandomMobile();
            const avatar = generateAvatarUrl(name);
            try {
              await setDoc(userDocRef, { 
                uid: user.uid,
                displayName: name,
                mobileNumber: mobile,
                photoURL: avatar,
                joinedAt: serverTimestamp() 
              });
            } catch (firestoreError) {
               console.error("Error writing user to Firestore:", firestoreError);
               setError("Could not save user session.");
            }
          }
          
          if (!dbUnsubscribe) {
            const usersCollectionRef = collection(db, 'artifacts', appId, 'public', 'data', 'users');
            dbUnsubscribe = onSnapshot(usersCollectionRef, (snapshot) => {
              const users = snapshot.docs.map(doc => doc.data());
              setUserList(users);
              setLoading(false);
            }, (dbError) => {
              console.error("Error fetching user list:", dbError);
              setError("Failed to load user list. Check permissions.");
              setLoading(false);
            });
          }
        } else {
          setLoading(true);
          try {
            if (initialAuthToken) {
              await signInWithCustomToken(auth, initialAuthToken);
            } else {
              await signInAnonymously(auth);
            }
          } catch (authError) {
            console.error("Authentication Error:", authError);
            setError("Failed to authenticate user.");
            setLoading(false);
          }
        }
      });

      return () => {
        authUnsubscribe();
        if (dbUnsubscribe) dbUnsubscribe();
      };
    } catch (e) {
        console.error("Firebase Initialization Error:", e);
        setError("Failed to initialize Firebase.");
        setLoading(false);
    }
  }, []);

  const currentUserProfile = userList.find(u => u.uid === userId);

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 text-cyan-400">Live User Profiles</h1>
          <p className="text-gray-400 text-base sm:text-lg">This application displays profiles for all connected users.</p>
        </div>
        
        {loading && <p className="text-center text-lg text-yellow-400">Authenticating & Loading Users...</p>}
        {error && <p className="text-center text-lg text-red-500">{error}</p>}
        
        {!loading && !error && (
          <div>
            {/* Current User Profile Section */}
            {currentUserProfile && (
                <div className="mb-10">
                    <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-white text-center">Your Profile</h2>
                    <div className="max-w-md mx-auto bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col sm:flex-row items-center sm:space-x-6">
                        <img className="w-24 h-24 rounded-full mx-auto sm:mx-0 mb-4 sm:mb-0 border-4 border-cyan-400 flex-shrink-0" src={currentUserProfile.photoURL} alt={`${currentUserProfile.displayName}'s avatar`} />
                        <div className="text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start text-lg text-white mb-2">
                                <UserIcon /> {currentUserProfile.displayName}
                            </div>
                            <div className="flex items-center justify-center sm:justify-start text-gray-400">
                                <PhoneIcon /> {currentUserProfile.mobileNumber}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            {/* All Users List */}
            <div>
                <h2 className="text-2xl sm:text-3xl font-semibold mb-6 text-white text-center">All Users ({userList.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {userList.map(user => (
                    <div key={user.uid} className={`bg-gray-800 rounded-xl shadow-lg p-5 transition-all duration-300 ${user.uid === userId ? 'ring-2 ring-green-400' : 'ring-1 ring-gray-700'}`}>
                        <div className="flex items-center space-x-4">
                            <div className="flex-shrink-0">
                                <img className="w-16 h-16 rounded-full border-2 border-gray-600" src={user.photoURL} alt={`${user.displayName}'s avatar`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-md font-medium text-white truncate flex items-center mb-1">
                                    <UserIcon />
                                    <span className="truncate">{user.displayName}</span>
                                </p>
                                <p className="text-sm text-gray-400 truncate flex items-center">
                                    <PhoneIcon />
                                    <span className="truncate">{user.mobileNumber}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                  ))}
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
