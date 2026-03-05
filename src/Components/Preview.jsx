import React from 'react';

function Preview({
  avatarurl, name, login, date, bio,
  public_repos, followers, following,
  location, blog, twitter, email,
  isLoading, error,
}) {

  /* ── Loading ── */
  /* ── Loading ── */
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-14 gap-5">
        <div className="relative">
          <div className="w-14 h-14 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-14 h-14 border-4 border-purple-500/10 border-b-purple-400 rounded-full" style={{ animation: 'spin 1.2s linear infinite reverse' }}></div>
        </div>
        <p className="text-blue-500 text-xs font-semibold tracking-widest animate-pulse">SYNCHRONIZING...</p>
      </div>
    );
  }

  /* ── Error ── */
  if (error) {
    const isRateLimit = error.title === 'Rate Limit Exceeded';
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${isRateLimit ? 'bg-yellow-100' : 'bg-red-100'}`}>
          {isRateLimit ? (
            <svg className="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          )}
        </div>
        <div className="space-y-1">
          <p className={`font-semibold ${isRateLimit ? 'text-yellow-600' : 'text-red-500'}`}>{error.title}</p>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">{error.message}</p>
        </div>
      </div>
    );
  }

  /* ── Profile ── */
  const links = [
    { icon: 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z', text: location, link: null },
    { icon: 'M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9.09 9.09 0 0 1-2.88 1.1 4.52 4.52 0 0 0-7.72 4.13A12.86 12.86 0 0 1 1.67 1.15a4.5 4.5 0 0 0-.61 2.27 4.52 4.52 0 0 0 2 3.76 4.48 4.48 0 0 1-2.05-.57v.06a4.52 4.52 0 0 0 3.62 4.43 4.5 4.5 0 0 1-2.04.08 4.53 4.53 0 0 0 4.22 3.15A9.05 9.05 0 0 1 0 19.54a12.76 12.86 0 0 0 6.92 2.03c8.3 0 12.84-6.87 12.84-12.83 0-.2 0-.42-.01-.63A9.22 9.22 0 0 0 23 3z', text: twitter ? `@${twitter}` : null, link: twitter ? `https://twitter.com/${twitter}` : null },
    { icon: 'M3.9 12a5 5 0 0 1 5-5h3v2H8.9a3 3 0 0 0 0 6h3v2h-3a5 5 0 0 1-5-5zm6-1h6v2h-6v-2zm8.1-5h-3v-2h3a5 5 0 0 1 0 10h-3v-2h3a3 3 0 0 0 0-6z', text: blog, link: blog ? (blog.startsWith('http') ? blog : `https://${blog}`) : null },
    { icon: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8l8 5 8-5v10H4z', text: email, link: email ? `mailto:${email}` : null },
  ];

  return (
    <div className="space-y-7">

      {/* Avatar + Name */}
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <div className="relative flex-shrink-0">
          <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-sm opacity-30"></div>
          <img
            className="relative w-24 h-24 rounded-full border-2 border-white shadow-xl object-cover"
            src={avatarurl}
            alt={name || 'GitHub Avatar'}
          />
        </div>

        <div className="flex-1 text-center sm:text-left space-y-1 pt-1">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            {name || 'Anonymous Coder'}
          </h2>
          <a
            href={`https://github.com/${login}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-500 font-medium text-sm transition-colors"
          >
            @{login}
          </a>
          <p className="text-slate-500 text-xs pt-0.5">
            Joined {date ? new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown'}
          </p>
          <p className="text-slate-600 text-sm leading-relaxed pt-1 max-w-md">
            {bio || "No bio provided."}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Repos', value: public_repos, color: 'text-blue-600' },
          { label: 'Following', value: following, color: 'text-indigo-600' },
          { label: 'Followers', value: followers, color: 'text-purple-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl py-4 text-center">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
            <p className={`text-2xl font-black mt-0.5 ${stat.color}`}>{stat.value ?? 0}</p>
          </div>
        ))}
      </div>

      {/* Links */}
      <div className="grid grid-cols-2 gap-2">
        {links.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-200 transition-all duration-200 ${item.text ? 'bg-slate-50 hover:bg-slate-100' : 'opacity-40 grayscale'
              }`}
          >
            <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d={item.icon} />
            </svg>
            {item.link && item.text ? (
              <a href={item.link} target="_blank" rel="noopener noreferrer"
                className="text-xs text-slate-700 hover:text-slate-900 truncate transition-colors">
                {item.text}
              </a>
            ) : (
              <span className="text-xs text-slate-400 truncate">{item.text || 'Not specified'}</span>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default Preview;
