import React, { useState } from "react";
import './index.css';
export default function WeddingCard() {

  const [openPage, setOpenPage] = useState(false);

  const mapLink = "https://www.google.co.in/maps/place/Halim+Muslim+PG+College/@26.4652393,80.3333848,17z/data=!3m1!4b1!4m6!3m5!1s0x399c476308381bd3:0xf921206e52c1bed1!8m2!3d26.4652393!4d80.3359597!16s%2Fg%2F11h0pbpf_?entry=ttu";

  if (openPage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-black text-white px-4 py-10 flex justify-center">
        <div className="max-w-3xl w-full bg-white/5 backdrop-blur-xl border border-emerald-700 rounded-3xl shadow-2xl p-8 md:p-12 text-center">

          <h2 className="text-3xl md:text-4xl text-emerald-200 font-semibold mb-6" style={{fontFamily:'serif'}}>
            Walima Ceremony
          </h2>

          <p className="text-emerald-300 text-sm mb-4">
            In the name of Allah the most Beneficent the most Merciful
          </p>

          <p className="mb-6">
            Mrs. (Late) Parvez Alam Khan cordially invites you to grace the
            Walima Ceremony
          </p>

          <h3 className="text-3xl font-bold text-emerald-100">
            Mohd Ayaz Khan
          </h3>

          <p className="text-emerald-300 text-sm">
            S/o Late Parvez Alam Khan
          </p>

          <p className="text-emerald-300 text-sm mb-4">
            Latouche Road, Kanpur
          </p>

          <p className="text-xl text-emerald-200 mb-2">Weds</p>

          <h3 className="text-3xl font-bold text-emerald-100">
            Simran Khan
          </h3>

          <p className="text-emerald-300 text-sm">
            D/o Nizamuddin
          </p>

          <p className="text-emerald-300 text-sm mb-6">
            Juhi Depot, Kanpur
          </p>

          <div className="border-t border-emerald-700 pt-6 mt-6">

            <p className="text-emerald-200">
              <span className="font-semibold text-emerald-300">Programme</span>
            </p>

            <p className="mt-2">Sunday | 05 April 2026</p>

            <p>Dinner : 08:00 PM</p>

            <p className="mt-3">
              <span className="text-emerald-300 font-semibold">Venue :</span>
              Halim Ground
            </p>

            <p>Chaman Ganj, Kanpur</p>

          </div>

          <div className="mt-10 text-sm text-emerald-300 space-y-1">
            <p>RSVP</p>
            <p>Masroor Ahmad Khan (Danish)</p>
            <p>Faiyaz Alam Khan</p>
            <p>Ovais Alam Khan</p>
            <p>Farhan Khan</p>
          </div>

          <button
            onClick={() => setOpenPage(false)}
            className="mt-10 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 transition font-semibold"
          >
            Back
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-black text-white flex flex-col items-center px-4">

      {/* Navbar */}
      <nav className="w-full text-center py-6 border-b border-emerald-700">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-wide text-emerald-100" style={{fontFamily:'serif'}}>
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
        </h1>

        <p className="text-sm md:text-base mt-2 text-emerald-300">
          In the name of Allah, the Most Gracious, the Most Merciful
        </p>
      </nav>

      {/* Main Card */}
      <div className="max-w-2xl w-full mt-12 bg-white/5 backdrop-blur-xl border border-emerald-700 rounded-3xl shadow-2xl p-8 md:p-12 text-center relative overflow-hidden">

        <div className="absolute -top-20 -left-20 w-72 h-72 bg-emerald-600 opacity-20 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-emerald-500 opacity-20 blur-3xl pointer-events-none"></div>

        <p className="uppercase tracking-[6px] text-emerald-300 text-xs md:text-sm">
          Wedding Invitation
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mt-8 text-emerald-100">
          Ayaz Khan
        </h2>
   
        <p className="text-2xl mt-2 text-emerald-300">&</p>

        <h2 className="text-4xl md:text-5xl font-bold mt-2 text-emerald-100">
          Simran Khan
        </h2>

        <p className="mt-6 text-emerald-200 leading-relaxed max-w-xl mx-auto">
          With the blessings of Allah (SWT), we joyfully invite you to share in
          the celebration of our Nikah ceremony.
        </p>

        <div className="mt-10 space-y-3 text-lg">
          <p>
            <span className="text-emerald-300 font-semibold">Date:</span>
            {' '}Sunday, 5 April 2026
          </p>

          <p>
            <span className="text-emerald-300 font-semibold">Venue:</span>
            {' '}Haleem Inter Ground
          </p>

          <p className="text-emerald-200">
            Chamanganj, Kanpur
          </p>
        </div>

        <div className="mt-10">
          <p className="italic text-emerald-300 text-sm md:text-base">
            "And We created you in pairs." — Qur'an 78:8
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">

          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 transition font-semibold"
          >
            View Location
          </a>

          <button
            onClick={() => setOpenPage(true)}
            className="px-6 py-3 rounded-full border border-emerald-500 hover:bg-emerald-700 transition font-semibold"
          >
            Open
          </button>

        </div>

      </div>

      <footer className="mt-12 text-emerald-400 text-center text-sm pb-10 max-w-xl">
        May Allah place barakah, love and mercy in this marriage and bless the
        couple with happiness in this life and the hereafter.

         
      </footer>

    </div>
  );
}
