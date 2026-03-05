import React, { useState, useEffect, useCallback } from "react";

const cache = {};

function Search({ setData, setIsLoading, setError }) {
  const [user, setUser] = useState("Ladla126");

  const clickHandle = useCallback(async () => {
    const username = user.trim();
    if (!username) return;

    if (cache[username.toLowerCase()]) {
      setError(null);
      setData(cache[username.toLowerCase()]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setData({});

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);

      if (response.status === 404) {
        setError({ title: 'User Not Found', message: `No GitHub account found for "${username}". Check the spelling and try again.` });
      } else if (response.status === 403) {
        setError({ title: 'Rate Limit Exceeded', message: 'GitHub allows 60 free requests per hour. You have reached the limit. Please wait a few minutes and try again.' });
      } else if (!response.ok) {
        setError({ title: 'Request Failed', message: `Something went wrong (HTTP ${response.status}). Please try again.` });
      } else {
        const userData = await response.json();
        cache[username.toLowerCase()] = userData;
        setData(userData);
      }
    } catch (err) {
      console.error('Network error:', err);
      setError({ title: 'Connection Error', message: 'Could not reach GitHub. Please check your internet connection.' });
    } finally {
      setIsLoading(false);
    }
  }, [user, setData, setIsLoading, setError]);

  useEffect(() => {
    clickHandle();
  }, [clickHandle]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Title */}
      <div className="text-center space-y-1">
        <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          GitLens
        </h1>
        <p className="text-slate-500 font-light text-sm tracking-widest uppercase">
          GitHub Profile Explorer
        </p>
      </div>

      {/* Search bar */}
      <div className="flex w-full items-center relative group">
        <div className="absolute left-4 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <input
          value={user}
          onChange={(e) => setUser(e.target.value)}
          className="glass-input w-full pl-12 pr-28 py-3.5 rounded-2xl text-base placeholder-slate-400 text-slate-800 transition-all outline-none"
          type="search"
          placeholder="Search GitHub username..."
          onKeyPress={(e) => e.key === 'Enter' && clickHandle()}
        />

        <button
          onClick={clickHandle}
          className="absolute right-1.5 px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg transition-all duration-300 transform active:scale-95"
        >
          Explore
        </button>
      </div>
    </div>
  );
}

export default Search;
