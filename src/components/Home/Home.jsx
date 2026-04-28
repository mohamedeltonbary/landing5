import React from 'react'
import Style from "./Home.module.css"

import photo1 from "../../assets/img1.jpg"
import photo2 from "../../assets/img2.jpg"
import photo3 from "../../assets/img3.jpg"
import photo4 from "../../assets/img4.jpg"
import photo5 from "../../assets/img5.jpg"

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-sky-50 text-slate-800 pt-32 pb-40">

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* 1. الصورة */}
        <div className="order-1 lg:order-1 relative group">
          {/* ظل ناعم جداً أزرق ورا الصورة */}
          <div className="absolute -inset-4 bg-sky-200/40 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-80 transition-all duration-700"></div>

          <div className="relative rounded-[2.5rem] overflow-hidden border-[6px] border-white shadow-2xl shadow-sky-200/50">
            <img
              src={photo5}
              alt="Summer Resort"
              className="w-full h-[550px] object-cover transform group-hover:scale-105 transition-transform duration-1000"
            />
          </div>
        </div>

        {/* 2. المحتوى */}
        <div className="order-2 lg:order-2 space-y-8 text-right flex flex-col items-end -mt-10">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 border border-sky-200">
            <span className="text-sky-600 text-[18px] font-black uppercase tracking-widest p-2 ">وجهتك الصيفية المثالية</span>
          </div>

          {/* صغرنا الخط هنا لـ 4xl و 5xl بدل الضخامة اللي فاتت */}
          <h1 className="text-slate-900 text-4xl md:text-5xl font-black leading-tight tracking-tight">
            استمتع بعطلة لا تُنسى <br />
            على ضفاف <span className="text-sky-500">الفيروز</span>
          </h1>

          <p className="text-slate-500 text-base md:text-lg max-w-lg leading-relaxed text-right">
            نحن نهتم بأدق تفاصيل إقامتك لنمنحك تجربة استرخاء حقيقية. من الغرف المطلة مباشرة على البحر إلى الأنشطة الترفيهية التي تناسب جميع أفراد العائلة، كل شيء مصمم ليجعلك تشعر بالراحة والسعادة في أحضان الطبيعة الخلابة.
          </p>

          <div className="flex flex-row gap-4 pt-4 justify-end w-full max-w-lg -mt-4">
            <button className="px-8 py-3.5 bg-sky-500 text-white font-bold rounded-xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-200 active:scale-95 text-sm cursor-pointer">
              احجز الآن
            </button>
            <button className="px-8 py-3.5 bg-white text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all text-sm cursor-pointer">
              تصفح الصور
            </button>
          </div>

          {/* الإحصائيات */}
          {/* <div className="pt-10 border-t border-slate-200 max-w-md w-full flex justify-between items-center">
            <div className="text-center">
              <p className="text-slate-900 text-xl font-black">+25</p>
              <p className="text-slate-400 text-[10px] uppercase font-bold mt-1">منتجع فاخر</p>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="text-center">
              <p className="text-sky-500 text-xl font-black">4.9/5</p>
              <p className="text-slate-400 text-[10px] uppercase font-bold mt-1">تقييم الخدمة</p>
            </div>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="text-center">
              <p className="text-slate-900 text-xl font-black">100%</p>
              <p className="text-slate-400 text-[10px] uppercase font-bold mt-1">آمان وخصوصية</p>
            </div>
          </div> */}
        </div>

      </div>

      
      {/* زرار الواتساب */}
      <a
        href="https://wa.me/201000000000" // هنا بتحط رقمك أو رقم تجريبي
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-10 z-[100] flex items-center group cursor-pointer"
      >
         <div className="bg-slate-900 text-white px-5 py-2 rounded-full ml-[-20px] pl-8 shadow-xl font-bold text-xs z-0">
          تواصل معنا سريعاً
        </div>
        <div className="bg-[#25D366] w-12 h-12 rounded-full flex items-center justify-center shadow-xl relative z-10 transition-transform hover:scale-110">
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </div>
      </a>

    </main>
  )
}

export default Home