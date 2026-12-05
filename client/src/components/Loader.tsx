const Loader = () => {
  return (
    <>
      <div role="status" aria-live="polite" aria-label="Loading Peaky Blogger"
        className="fixed inset-0 w-screen h-screen bg-neutral-900/80 
        flex flex-col items-center justify-center z-200 text-white"
      >
        <p className="animate-pulse font-mono tracking-[0.3em] uppercase mb-4">
          Syncing PeakyBlogger Data...
        </p>

        <div className="frontier-loader" aria-hidden="true">
          <div className="outer-ring"></div>
          <div className="middle-base">
              <div className="middle-wavefront"></div>
          </div>
          <div className="inner-fill-empty"></div>
        </div>

      </div> 
    </>
  );
};

export default Loader;