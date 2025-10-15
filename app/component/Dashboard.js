import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext([
    { name: 'Guest' },
    () => {},
]);

function Dashboard() {
    const [ user, setUser ] = useContext(UserContext); 

    const [username, setUsername] = useState(''); 

    const setUserData = () => {
        setUser(prevUser => ({ 
            ...prevUser, 
            name: username 
        })); 
        setUsername('');
    }

    return (
        <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-2xl space-y-6 max-w-sm mx-auto mt-10" style={{ gap: '20px' }}>
            <h1 className="text-2xl font-semibold text-gray-800">Welcome, {user.name}</h1>
            <input
                type="text"
                id="id"
                name="name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Change Your Name"
                className="w-full border border-gray-300 focus:border-blue-500 rounded-lg py-3 px-5 outline-none transition duration-150 ease-in-out placeholder-gray-500 text-gray-700"
            />
            <button 
                onClick={setUserData} 
                disabled={username === ''} 
                className={`inline-flex items-center justify-center w-full px-8 py-3 font-sans font-medium tracking-wide text-white rounded-lg shadow-md transition duration-200 ease-in-out
                    ${username === '' ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'}
                `}
            >
                Set Username
            </button>
            <p className="text-sm text-gray-500 pt-2">Context State: {user.name}</p>
        </div>
    )
}


export default function App() {
    const [user, setUser] = useState({ name: 'Test User' });
    const userContextValue = [user, setUser];

    return (
        <div className="bg-gray-50 font-sans antialiased p-4">
            <UserContext.Provider value={userContextValue}>
                <Dashboard />
            </UserContext.Provider>
        </div>
    );
}
