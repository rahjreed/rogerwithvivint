import React from 'react';
import ContactOnly from './ContactOnly.jsx';

// Contact-only mode is deliberate: all prior marketing, referral, event, and
// campaign routes show the same neutral contact page. The old components remain
// in source control for a future approved restoration.
export default function App(){
 return <ContactOnly />;
}
