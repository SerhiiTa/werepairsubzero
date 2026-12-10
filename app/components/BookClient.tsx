"use client";
import Header from "./Header";
import Footer from "./Footer";
import { BookingForm } from "./BookingModal";

export default function BookClient() {
  return (
    <>
      <Header />
      <main className="bg-slate-50 px-4 sm:px-6 pt-32 pb-20">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1E293B] mb-3">
            Book Sub-Zero Repair
          </h1>
          <p className="text-slate-600 mb-8">
            Mon – Sat, 8:00 AM – 6:00 PM. $120 diagnostic, applied toward the work if the repair
            proceeds. Prefer to talk? Call{" "}
            <a href="tel:3464138813" className="text-[#1D4ED8] font-semibold">(346) 413-8813</a>.
          </p>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <BookingForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
