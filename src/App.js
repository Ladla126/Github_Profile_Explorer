import React, { useState } from 'react';
import Search from './Components/Search';
import Preview from './Components/Preview';

function App() {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
      {/* Background */}
      <div className="mesh-bg" />

      {/* Single merged gray card */}
      <div className="merged-card w-full max-w-2xl animate-float relative z-10">

        {/* Search Section */}
        <div className="px-8 pt-8 pb-6">
          <Search
            setIsLoading={setIsLoading}
            setData={setData}
            setError={setError}
          />
        </div>

        {/* Divider */}
        <div className="card-divider" />

        {/* Profile Section */}
        <div className="px-8 pt-6 pb-8">
          <Preview
            avatarurl={data.avatar_url}
            bio={data.bio}
            email={data.email}
            followers={data.followers}
            following={data.following}
            location={data.location}
            login={data.login}
            name={data.name}
            date={data.created_at}
            public_repos={data.public_repos}
            twitter={data.twitter_username}
            blog={data.blog}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>

      <footer className="mt-6 text-gray-600 text-xs font-light relative z-10">
        Built with ✨ for GitHub Explorers
      </footer>
    </div>
  );
}

export default App;
