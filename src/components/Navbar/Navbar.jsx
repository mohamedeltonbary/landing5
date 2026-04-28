import React, { useState } from 'react'

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false)

  return (
    <nav className="fixed w-full z-[100] top-0 left-0 bg-[#F8FCFF]/85 backdrop-blur-xl border-b border-sky-100 px-8 md:px-16 py-5 shadow-[0_10px_40px_rgba(14,165,233,0.08)]">

      <div className="container mx-auto flex justify-between items-center">

        {/* اللوجو - Logo */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-10 h-10 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/20 transform group-hover:rotate-[15deg] transition-all duration-300">
            <svg className="w-6 h-6 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
            </svg>
          </div>
          <span className="text-slate-700 text-2xl font-black tracking-widest ml-2">
            VIBE<span className="text-sky-400">RESORTS</span>
          </span>
        </div>

        {/* روابط التنقل - Desktop */}
        <div className="hidden lg:flex items-center gap-12 text-sm font-bold tracking-wide">
          <a href="#" className="text-slate-700 hover:text-sky-400 transition-all relative group">
            الوجهات
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="text-slate-700 hover:text-sky-400 transition-all relative group">
            الفنادق
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="text-slate-700 hover:text-sky-400 transition-all relative group">
            العروض
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 transition-all group-hover:w-full"></span>
          </a>
          <a href="#" className="text-slate-700 hover:text-sky-400 transition-all relative group ">
            تواصل معنا
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 transition-all group-hover:w-full"></span>
          </a>
        </div>

        {/* أزرار الحجز واللغة - Desktop */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="text-slate-700 text-sm font-bold hover:text-sky-500 transition-colors">
            EN
          </button>
          <button className="bg-sky-500 text-slate-950 px-7 py-3 rounded-xl text-sm font-black hover:bg-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all active:scale-95 cursor-pointer">
            احجز رحلتك
          </button>
        </div>

        {/* زرار الموبايل */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="lg:hidden w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20"
        >
          {openMenu ? (
            <svg className="w-6 h-6 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      {/* Mobile Menu */}
      <div className={`${openMenu ? 'max-h-[400px] opacity-100 mt-5' : 'max-h-0 opacity-0 mt-0'} lg:hidden overflow-hidden transition-all duration-300`}>
        <div className="bg-white/90 border border-sky-100 rounded-2xl shadow-xl p-5 flex flex-col gap-4 text-right">
          <a href="#" className="text-slate-700 font-bold hover:text-sky-500 transition-all">
            الوجهات
          </a>
          <a href="#" className="text-slate-700 font-bold hover:text-sky-500 transition-all">
            الفنادق
          </a>
          <a href="#" className="text-slate-700 font-bold hover:text-sky-500 transition-all">
            العروض
          </a>
          <a href="#" className="text-slate-700 font-bold hover:text-sky-500 transition-all">
            تواصل معنا
          </a>

          <div className="h-[1px] bg-sky-100 my-2"></div>

          <button className="text-slate-700 text-sm font-bold text-right hover:text-sky-500 transition-colors">
            EN
          </button>

          <button className="bg-sky-500 text-slate-950 px-7 py-3 rounded-xl text-sm font-black hover:bg-sky-400 transition-all active:scale-95">
            احجز رحلتك
          </button>
        </div>
      </div>

    </nav>
  )
}

export default Navbar