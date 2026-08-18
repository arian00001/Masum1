export default function HomeSkeleton() {
  const Block = ({ className = "" }) => (
    <div className={`bg-[#0A0A0A]/8 dark:bg-white/8 rounded-xl animate-pulse ${className}`} />
  );

  return (
    <div className="relative">
      <div className="min-h-screen flex flex-col justify-center px-5 sm:px-8 pt-20 pb-10">
        <div className="max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto w-full space-y-6">
          <div className="flex items-center gap-2">
            <Block className="h-8 w-28 rounded-full" />
            <Block className="h-8 w-20 rounded-full" />
          </div>
          <div className="space-y-3">
            <Block className="h-14 w-3/4" />
            <Block className="h-14 w-1/2" />
          </div>
          <Block className="h-4 w-full" />
          <Block className="h-4 w-2/3" />
          <div className="flex items-center gap-4 mt-4">
            <Block className="w-16 h-16 rounded-2xl" />
            <div className="space-y-2">
              <Block className="h-3 w-24" />
              <Block className="h-3 w-32" />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Block className="h-12 w-36 rounded-xl" />
            <Block className="h-12 w-28 rounded-xl" />
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-8 max-w-md sm:max-w-xl lg:max-w-3xl xl:max-w-5xl mx-auto space-y-6 pb-28">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3">
            <Block className="h-8 w-40" />
            <Block className="h-4 w-56" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
              {[0, 1, 2, 3].map((j) => (
                <Block key={j} className="h-24 rounded-3xl" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}