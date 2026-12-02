import React from 'react';
import { Maximize2, MessageSquare, Star } from 'lucide-react';
import { IMG_RAHJ_PROFILE, INSTAGRAM_URL, TIKTOK_URL, SOCIAL_HANDLE, InstagramIcon, TikTokIcon, NEXTDOOR_REVIEWS, triggerTextMsg } from './brand.jsx';

export default function MeetRoger({ setSelectedReview, onContact = triggerTextMsg, showDaycareVideo = false }) {
return <>
      {/* --- BLOCK 3: ABOUT ROGER & COMMUNITY BRAVERY --- */}
      <section className="py-20 px-6 bg-slate-50 text-slate-900 border-y border-slate-200">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

            <div className="md:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden bg-white border border-slate-200 p-2 shadow-md">
                <img src={IMG_RAHJ_PROFILE} alt="Roger Reed" className="w-full h-auto rounded-xl object-cover" />
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm">
                <div className="text-sm font-bold text-slate-900">3,000+ Systems Installed</div>
                <div className="text-xs text-slate-500 mt-0.5">Certified Vivint Smart Home Expert</div>
              </div>

              {/* Social account links intentionally withheld pending approved renaming. */}
            </div>

            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#007A48]">MEET YOUR TECHNICIAN</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Roger Reed</h2>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed font-normal">As a Smart Home Expert, I help homeowners plan and install a system that fits their home. With 3,000+ systems installed, I bring hands-on experience to every introduction. For account, technical support, or billing needs, Vivint’s official support team is ready to help.</p>

              <div className="bg-white border border-slate-200 p-[1.125rem] rounded-xl space-y-2 shadow-sm">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide">Documented Community Bravery</h4>
                <p className="text-slate-600 text-xs leading-relaxed italic">
                  In 2014, Roger intervened during a break-in at a Muncie, Indiana daycare, protecting children and staff before police arrived—an event covered across Indiana news outlets.
                </p>
              </div>

              {/* Daycare News Video — temporarily hidden on customer hub */}
              {showDaycareVideo && <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider block">Indiana News Archive Footage</span>
                <div className="rounded-xl overflow-hidden shadow-lg aspect-video border border-slate-300 bg-black">
                  <iframe loading="lazy"
                    src="https://player.mediadelivery.net/embed/587199/414c828d-71ce-4777-879d-780f97f3b880?autoplay=false&loop=false&muted=false&preload=none"
                    className="w-full h-full border-none"
                    allow="fullscreen"
                    title="Roger Daycare Heroics News Feature"
                  />
                </div>
              </div>}

              <div className="pt-2">
                <button
                  onClick={() => onContact("Consultation with Roger Reed")}
                  className="px-8 py-3.5 bg-[#005A36] hover:bg-[#007A48] text-white rounded-full font-bold text-xs uppercase tracking-wider transition-colors flex items-center space-x-2 shadow-md animate-wobble"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>TEXT ROGER REED DIRECTLY</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Customer marketing videos withheld for privacy and consent review. */}
{/* --- BLOCK 4: NEXTDOOR PROOF GALLERY --- */}
      <section className="py-16 px-6 bg-[#05080E] border-b border-white/10"><div className="max-w-4xl mx-auto text-center"><h3 className="text-2xl font-bold text-white">Local Nextdoor Recommendations</h3><p className="text-slate-300 mt-3">See Roger's publicly shared recommendations on Nextdoor. Customer screenshots are temporarily hidden pending privacy review.</p><a className="text-emerald-300 underline inline-block mt-4" href="https://nextdoor.com/page/tech-rahj-home-security-fishers-in" target="_blank" rel="noopener noreferrer">View Roger's Nextdoor page</a></div></section>


</>;
}
