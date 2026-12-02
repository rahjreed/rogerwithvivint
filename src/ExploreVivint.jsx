import React from 'react';
import ProductGallery from './ProductGallery.jsx';

export default function ExploreVivint({ setSelectedProduct }) {
return <>
        {/* Main Hero Video Player */}
        {/* Marketing overview video withheld for customer privacy review. */}

      {/* Promotional camera video withheld during privacy review. */}
<section className="content-width section-padding" aria-labelledby="prospect-offers-heading">
        <div className="section-intro">
          <span className="eyebrow">NEW-CUSTOMER OPTIONS</span>
          <h2 id="prospect-offers-heading">Ask about introductory offers</h2>
          <p>Some prospective customers may be eligible for introductory monitoring as low as $3.65 per month for six months. This is not a universal price or an offer available to every installation. Regular monitoring rates apply afterward; equipment, installation, fees, and other terms may apply. Contact Roger to confirm whether the offer is currently available and whether you qualify.</p>
        </div>
      </section>
      {/* --- BLOCK 2: HARDWARE LINEUP --- */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00D2B4]">FIND YOUR FIT</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">Vivint Smart Home Hardware</h2>
          <p className="text-slate-400 text-xs mt-1">Select any equipment item to explore options or text Roger directly. Confirm current models, features, and availability with Roger.</p>
        </div>

        <ProductGallery onSelect={setSelectedProduct} />
      </section>


</>;
}
