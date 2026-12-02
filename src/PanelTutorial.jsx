import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const PANEL_PLAY_URL = 'https://player.mediadelivery.net/play/587199/eaa2d055-1343-4c49-bb9d-3ee2852d574c';
export const PANEL_EMBED_URL = 'https://player.mediadelivery.net/embed/587199/eaa2d055-1343-4c49-bb9d-3ee2852d574c?autoplay=false&loop=false&muted=false&preload=none';

export default function PanelTutorial() {
  return <article className="panel-tutorial"><div><span className="eyebrow">FILMED INSIDE ROGER’S OWN HOME</span><h2>Inside Roger’s House: How to Use Your Vivint Smart Hub</h2><p>This is Roger’s actual house—not a showroom or a staged demonstration. Roger walks you through the Vivint Smart Hub as he uses it in his own home, so you can see the controls and learn the basics before trying them on your system. Your equipment and settings may vary.</p></div><div className="tutorial-player"><iframe src={PANEL_EMBED_URL} title="Roger demonstrating his Vivint Smart Hub inside his own house" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div><a className="text-button" href={PANEL_PLAY_URL} target="_blank" rel="noopener noreferrer">Open Video <ArrowUpRight size={16} /></a></article>;
}
