import React from 'react';

// Previous customer site moved to a separately maintained project.
// Retire all public routes here; do not redirect the employer-branded domain.
export default function App(){
 return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:'32px',background:'#0b0d10',color:'#f5f5f5',fontFamily:'system-ui,sans-serif'}}>
  <div style={{maxWidth:'460px',textAlign:'center'}}>
   <h1 style={{fontSize:'30px',lineHeight:1.2,marginBottom:18}}>This site is no longer available.</h1>
   <p style={{fontSize:'16px',lineHeight:1.7,color:'#cbd0d5'}}>The previous website has been retired.</p>
  </div>
 </main>;
}
