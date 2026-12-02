import React from 'react';
import {ArrowLeft,ArrowUpRight,BookOpen,Star,Users,Maximize2} from 'lucide-react';
import ReferralForm from './ReferralForm.jsx';
import MarketingOffice from './MarketingOffice.jsx';
import NextdoorReview,{NEXTDOOR_REVIEW_URL} from './NextdoorReview.jsx';
import {NEXTDOOR_REVIEWS} from './brand.jsx';
import Modal from './Modal.jsx';
import './referral-light.css';
import './customer-resources.css';

export default function CustomerResources({section}){
 const [expanded,setExpanded]=React.useState(null);
 return <div className="customer-resources">
  <div className="customer-resources-top"><a href="#home"><ArrowLeft size={17}/> BACK TO ROGER'S CONTACT PAGE</a><nav aria-label="Customer resources"><a href="#review" aria-current={section==='review'?'page':undefined}><Star size={15}/> Nextdoor</a><a href="#refer" aria-current={section==='refer'?'page':undefined}><Users size={15}/> Referrals</a><a href="#marketing" aria-current={section==='marketing'?'page':undefined}><BookOpen size={15}/> Customer login</a></nav></div>
  {section==='review'&&<div className="customer-reviews">
   <NextdoorReview/>
   <section className="customer-proof" aria-labelledby="customer-proof-title"><span>REAL LOCAL CUSTOMER FEEDBACK</span><h2 id="customer-proof-title">Nextdoor Recommendations</h2><p>Read what neighbors have shared about their experience with Roger. Select a review to enlarge it, or visit the public Nextdoor page.</p>
    <div className="customer-review-gallery">{NEXTDOOR_REVIEWS.map((src,i)=><button key={src} type="button" aria-label={'Enlarge Nextdoor customer review '+(i+1)} onClick={()=>setExpanded(src)}><img src={src} alt={'Nextdoor review screenshot '+(i+1)} loading="lazy"/><Maximize2 size={18}/></button>)}</div>
    <a href={NEXTDOOR_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="customer-review-link"><Star size={17}/> VISIT ROGER ON NEXTDOOR <ArrowUpRight size={16}/></a>
   </section>
   {expanded&&<Modal title="Nextdoor customer recommendation" onClose={()=>setExpanded(null)}><img className="customer-expanded-review" src={expanded} alt="Enlarged Nextdoor review"/></Modal>}
  </div>}
  {section==='refer'&&<div className="referral-light-section customer-referrals"><div className="narrow-width section-padding"><ReferralForm/></div></div>}
  {section==='marketing'&&<MarketingOffice/>}
 </div>;
}
