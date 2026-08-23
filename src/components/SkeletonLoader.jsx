const Block = ({ w = 'full', h = 6, className = '' }) => (
  <div className={`rounded-xl shimmer ${className}`} style={{ width: `${w === 'full' ? '100' : w}%`, height: `${h * 4}px` }} />
);

const SkeletonLoader = () => (
  <div className="space-y-4">
    {/* Main card */}
    <div className="card p-8 space-y-6">
      <div className="flex justify-between items-start">
        <div className="space-y-3 flex-1">
          <Block w={30} h={5} />
          <Block w={50} h={20} />
          <Block w={40} h={5} />
        </div>
        <div className="w-28 h-28 rounded-3xl shimmer ml-6" />
      </div>
      <div className="h-px" style={{ background: 'var(--border-soft)' }} />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className="stat-box p-4 space-y-2">
            <Block w={60} h={3} />
            <Block w={80} h={5} />
            <Block w={40} h={3} />
          </div>
        ))}
      </div>
    </div>

    {/* Hourly */}
    <div className="card p-6 space-y-4">
      <Block w={30} h={4} />
      <div className="flex gap-2">
        {Array.from({length:6}).map((_,i) => (
          <div key={i} className="flex-shrink-0 w-16 h-24 rounded-2xl shimmer" />
        ))}
      </div>
      <Block w='full' h={9} />
    </div>

    {/* 2-col */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="card p-6 h-56 shimmer" />
      <div className="card p-6 h-56 shimmer" />
    </div>

    {/* AQI */}
    <div className="card p-6 space-y-4">
      <Block w={20} h={4} />
      <div className="flex gap-4 items-center">
        <div className="w-20 h-20 rounded-2xl shimmer flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Block w={40} h={6} />
          <Block w={80} h={4} />
        </div>
      </div>
      <Block w='full' h={3} />
    </div>

    {/* Forecast */}
    <div className="card p-6 space-y-1">
      <Block w={20} h={4} />
      {Array.from({length:5}).map((_,i) => (
        <div key={i} className="flex gap-4 items-center py-3">
          <Block w={12} h={4} />
          <div className="w-8 h-8 rounded-full shimmer flex-shrink-0" />
          <div className="flex-1"><Block w='full' h={3} /></div>
          <Block w={16} h={4} />
        </div>
      ))}
    </div>
  </div>
);

export default SkeletonLoader;
