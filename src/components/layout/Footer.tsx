import AnimatedLogo from '../AnimatedLogo';

export default function Footer() {
  return (
    <footer className="bg-background-light dark:bg-background-dark py-12 px-6 border-t border-primary/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <AnimatedLogo className="h-10 md:h-12" />
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 text-center md:text-left">
            © {new Date().getFullYear()} NAAAS Holding Venture BD LTD. All rights reserved.
          </span>
        </div>
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-6">
            <a className="text-slate-400 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined" style={{ fontFamily: 'Material Symbols Outlined' }}>public</span>
            </a>
            <a className="text-slate-400 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined" style={{ fontFamily: 'Material Symbols Outlined' }}>mail</span>
            </a>
            <a className="text-slate-400 hover:text-primary transition-colors" href="#">
              <span className="material-symbols-outlined" style={{ fontFamily: 'Material Symbols Outlined' }}>link</span>
            </a>
          </div>
          <div className="text-sm font-medium text-slate-500 dark:text-slate-400 flex flex-col items-center md:items-end gap-1.5 text-center md:text-right mt-4">
            <span className="italic">All right reserved by the company for We will build a web.</span>
            <span className="flex items-center gap-2">
              Development Partner 
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500 animate-pulse tracking-widest text-xl uppercase drop-shadow-sm">
                AIS
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
