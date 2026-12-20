const Footer = () => {
  return (
    <>
      <footer className="font-space relative z-50 bg-[#41533b] dark:bg-[#1D281E] border-t-2 border-teal-500 dark:border-teal-900">
        <div className="container mx-auto text-slate-100 dark:text-slate-300 text-center text-xs md:text-sm pt-3 pb-4">
        <strong> 
         <div className="flex flex-col items-center">
            <span className="font-mono text-[10px] sm:text-[12px] tracking-[0.2em] mb-2">
              Peaky Blogger // 💠 // WALKS_&&_FOOD: MAYBE A REVIEW OR TWO
              © {new Date().getFullYear() }  J.D.Battye - Future Source / The Universe.
            </span>
            <div className="h-px w-24 bg-linear-to-r from-cyan-400 to-transparent opacity-50"></div>
          </div>
         </strong>
        </div>
      </footer>
    </>
  );
};

export default Footer;