import JMSLogo from '../assets/logos/JMSLogoBlack.png';
import artOfJoeLogo from '../assets/logos/AOJ_LogoColor.png';
import eimmigratelogo from '../assets/logos/e-immigrate logo NEW 2.png';
import ossjLogo from '../assets/logos/open source san jose logo.png';
import pogueCalLogo from '../assets/logos/pogueclavertLaw.jpg';
import sitLogo from '../assets/logos/SITLogo.png';
import cypressLogo from '../assets/logos/cypressLogo.png';
// import tigdLogo from '../assets/logos/titleOnlyTIGD.png';

export const namedImageMap = {
  jmstudios: JMSLogo,
  ossj: ossjLogo,
  // tigd: tigdLogo,
  artofjoe: artOfJoeLogo,
  eimmigrate: eimmigratelogo,
  pogueCalvert: pogueCalLogo,
  sitLogo,
  cypressLogo,
} as const;

export type NamedImageNames = keyof typeof namedImageMap;