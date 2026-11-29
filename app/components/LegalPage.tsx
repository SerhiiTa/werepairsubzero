"use client";
import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="bg-white px-4 sm:px-6 pt-32 pb-20">
        <article className="max-w-[760px] mx-auto text-slate-600 text-[15px] leading-relaxed [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-[#1E293B] [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_li]:mb-1.5 [&_a]:text-[#1D4ED8] [&_a]:underline">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-2">{title}</h1>
          <p className="text-sm text-slate-400">Effective date: {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
