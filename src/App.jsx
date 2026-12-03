import React, {lazy,Suspense} from 'react';
import {isTruckPath} from './truck.js';
import {isHolidayPath} from './holiday.js';
import PwaStatus from './PwaStatus.jsx';
import LegalPage,{isLegalPath} from './LegalPages.jsx';
const Hub=lazy(()=>import('./Hub.jsx'));
const TruckLanding=lazy(()=>import('./TruckLanding.jsx'));
const TikTokPromo=lazy(()=>import('./TikTokPromo.jsx'));
const CostaRica=lazy(()=>import('./CostaRica.jsx'));
export default function App(){
 const path=window.location.pathname;
 return <><PwaStatus/><Suspense fallback={<p role="status" style={{padding:24}}>Loading Roger Reed's customer resources…</p>}>{isLegalPath(path)?<LegalPage/>:/^\/tiktok(?:\/index\.html|\/)?$/.test(path)?<TikTokPromo/>:/^\/costa-rica(?:\.html|\/(?:index\.html)?)?$/.test(path)?<CostaRica/>:isHolidayPath(path)?<TruckLanding holiday/>:isTruckPath(path)?<TruckLanding/>:<Hub/>}</Suspense></>;
}
