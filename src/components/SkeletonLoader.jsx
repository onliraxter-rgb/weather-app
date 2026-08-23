const SkeletonLoader = () => (
  <div className="space-y-4 animate-pulse">
    {/* Main card skeleton */}
    <div className="glass rounded-3xl p-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="h-4 bg-white/10 rounded-full w-40" />
          <div className="h-32 bg-white/10 rounded-2xl w-64" />
          <div className="h-4 bg-white/10 rounded-full w-56" />
        </div>
        <div className="w-36 h-36 bg-white/10 rounded-3xl self-center" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-20 bg-white/10 rounded-2xl shimmer" />
        ))}
      </div>
    </div>

    {/* Hourly chart skeleton */}
    <div className="glass rounded-3xl p-6 h-64 shimmer" />

    {/* Two column skeletons */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="glass rounded-3xl p-6 h-56 shimmer" />
      <div className="glass rounded-3xl p-6 h-56 shimmer" />
    </div>

    {/* Forecast skeleton */}
    <div className="glass rounded-3xl p-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-3">
          <div className="h-4 bg-white/10 rounded-full w-14 shimmer" />
          <div className="h-8 w-8 bg-white/10 rounded-full shimmer" />
          <div className="flex-1 h-3 bg-white/10 rounded-full shimmer" />
          <div className="h-4 bg-white/10 rounded-full w-16 shimmer" />
        </div>
      ))}
    </div>
  </div>
);

export default SkeletonLoader;
