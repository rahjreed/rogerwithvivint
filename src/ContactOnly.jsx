import React, {useEffect} from 'react';
import {ArrowUpRight, Mail, MessageCircle, Phone, ShieldCheck, Headphones, MapPin} from 'lucide-react';
import {IMG_RAHJ_PROFILE, PHONE_NUMBER, VIVINT_CORPORATE_SERVICE, VivintLogo} from './brand.jsx';
import './contact-only.css';

const ROGER_EMAIL = 'roger.reed@vivint.com';
const VIVINT_SUPPORT_URL = 'https://www.vivint.com/company/contact-us';
const ROGER_SMS_URL = 'sms:1'+PHONE_NUMBER.replace(/\D/g,'');

export default function ContactOnly(){
 useEffect(()=>{document.title='Contact Roger Reed | Vivint Smart Home Expert';},[]);
 return <div className="contact-site">
  <a href="#contact-main" className="contact-skip">Skip to contact information</a>
  <header className="contact-header">
   <div className="contact-container contact-header-inner">
    <div className="contact-brand"><VivintLogo className="contact-vivint-logo"/><span className="contact-brand-divider"/><span>ROGER REED<small>SMART HOME EXPERT</small></span></div>
    <span className="contact-header-area"><MapPin size={15}/> CENTRAL INDIANA</span>
   </div>
  </header>
  <main id="contact-main" className="contact-main contact-container">
   <div className="contact-hero">
    <div className="contact-hero-copy">
     <div className="contact-eyebrow"><span className="contact-status-dot"/> YOUR DIRECT CONNECTION</div>
     <h1>Need to Reach<br/><span>Roger Reed?</span></h1>
     <p className="contact-lead">I'm Roger, a Vivint Smart Home Expert serving Central Indiana. Here's how to contact me directly.</p>
     <div className="contact-buttons">
      <a className="contact-button contact-button-primary" href={'tel:'+PHONE_NUMBER}><Phone size={21}/> CALL ROGER <ArrowUpRight size={18}/></a>
      <a className="contact-button contact-button-secondary" href={ROGER_SMS_URL}><MessageCircle size={21}/> TEXT ROGER <ArrowUpRight size={18}/></a>
     </div>
     <div className="contact-details"><span>DIRECT PHONE</span><a href={'tel:'+PHONE_NUMBER}>{PHONE_NUMBER}</a></div>
     <div className="contact-details"><span>WORK EMAIL</span><a href={'mailto:'+ROGER_EMAIL}>{ROGER_EMAIL}</a></div>
    </div>
    <div className="contact-photo-panel">
     <div className="contact-photo-glow"/>
     <img src={IMG_RAHJ_PROFILE} alt="Roger Reed wearing Vivint apparel" fetchPriority="high"/>
     <div className="contact-photo-caption"><strong>ROGER REED</strong><span>Vivint Smart Home Expert</span></div>
    </div>
   </div>
   <section className="contact-support" aria-labelledby="contact-support-heading">
    <div className="contact-support-icon"><Headphones size={26}/></div>
    <div className="contact-support-copy"><span>OFFICIAL CUSTOMER SUPPORT</span><h2 id="contact-support-heading">Need Help With Your Vivint Account?</h2><p>For billing, account assistance, technical support, or service questions, contact Vivint directly through its official customer service channels.</p></div>
    <div className="contact-support-actions"><a href={'tel:'+VIVINT_CORPORATE_SERVICE} className="contact-support-number"><Phone size={18}/>{VIVINT_CORPORATE_SERVICE}</a><a href={VIVINT_SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="contact-support-link">VIVINT CUSTOMER SUPPORT <ArrowUpRight size={17}/></a></div>
   </section>
   <div className="contact-smallprint"><ShieldCheck size={15}/><span>This is Roger Reed's personal contact page, not Vivint's corporate customer-service website.</span></div>
  </main>
  <footer className="contact-footer"><div className="contact-container"><span>ROGER WITH VIVINT</span><span>© {new Date().getFullYear()} Roger Reed</span></div></footer>
 </div>;
}
