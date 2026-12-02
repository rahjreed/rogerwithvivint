import React,{lazy,Suspense,useEffect,useState} from 'react';
import ContactOnly from './ContactOnly.jsx';
const CustomerResources=lazy(()=>import('./CustomerResources.jsx'));

const customerSections=new Set(['review','refer','marketing']);
function selectedSection(){const hash=window.location.hash.slice(1).toLowerCase();return customerSections.has(hash)?hash:null;}

// All historical promotional URLs keep using the simple contact homepage.
// Customer referral, review and learning tools are selectively accessible by hash.
export default function App(){
 const [section,setSection]=useState(selectedSection);
 useEffect(()=>{const update=()=>{setSection(selectedSection());window.scrollTo(0,0);};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);
 return section?<Suspense fallback={<p role="status" style={{padding:30}}>Opening customer resources…</p>}><CustomerResources section={section}/></Suspense>:<ContactOnly/>;
}
