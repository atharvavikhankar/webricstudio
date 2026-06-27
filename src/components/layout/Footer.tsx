

export function Footer() {
  return (
    <footer className="bg-[#FAFAFA] border-t border-slate-100">
      <div className="w-full max-w-[1100px] mx-auto px-5 md:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#0f172a] text-[17px] tracking-tight">Webric</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-[13px] text-[#94a3b8] font-medium">
            <a href="#" className="hover:text-[#0f172a] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#0f172a] transition-colors">Terms</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#0f172a] transition-colors">GitHub</a>
          </div>

          {/* Copyright */}
          <div className="text-[13px] text-[#94a3b8]">
            © {new Date().getFullYear()} Webric
          </div>
        </div>
      </div>
    </footer>
  );
}
