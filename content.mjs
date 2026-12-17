export const business = {
  name: 'Vow Multimedia',
  catalog: 'https://wa.me/c/27762644702',
  maps: 'https://maps.app.goo.gl/55xpE7xQ3beETMbKA',
  address: 'Maelwane Section, Ga Mongatane, Driekop, 1129',
  phones: [
    { label: '076 264 4702', number: '+27762644702' },
    { label: '076 805 6285', number: '+27768056285' },
  ],
  social: {
    Facebook: 'https://web.facebook.com/promisevow.mokwala',
    Instagram: 'https://www.instagram.com/promisevow_sa/',
    TikTok: 'https://www.tiktok.com/@vowmultimedia',
    YouTube: 'https://www.youtube.com/@vowmultimedia3751',
  },
};

export const services = [
  {
    id: 'media', name: 'Media production', image: 'camera-set',
    summary: 'Event photography, videography and portraits for the moments you want to keep.',
    items: [
      { name: 'Event photography', price: 'R850', unit: 'from', detail: 'Coverage for celebrations, functions and gatherings.' },
      { name: 'Event videography', price: 'R1,500', unit: 'from', detail: 'Event filming with an edited highlight video.' },
      { name: 'Portrait session', price: 'R450', unit: 'from', detail: 'Individual, couple and family portraits.' },
    ],
  },
  {
    id: 'printing', name: 'Printing & design', image: 'printed-jersey',
    summary: 'Custom heat-pressed apparel, posters and graphics for occasions, teams and businesses.',
    items: [
      { name: 'Custom T-shirt printing', price: 'R150', unit: 'from', detail: 'Heat-press printing for personal, team and business apparel.' },
      { name: 'Poster printing', price: 'R35', unit: 'from', detail: 'Print posters for events, promotions and notices.' },
      { name: 'Graphic design', price: 'R200', unit: 'from', detail: 'Artwork for posters, flyers and print projects.' },
    ],
  },
  {
    id: 'cafe', name: 'Internet café', image: 'studio-exterior',
    summary: 'Internet access and everyday document services at our Driekop studio.',
    items: [
      { name: 'Internet access', price: 'R20', unit: 'per hour', detail: 'Browse, email and work online.' },
      { name: 'Black & white printing', price: 'R3', unit: 'per page', detail: 'A4 printing for documents and forms.' },
      { name: 'Colour printing', price: 'R8', unit: 'per page', detail: 'A4 colour printing for files and documents.' },
      { name: 'Scanning', price: 'R5', unit: 'per page', detail: 'Scan paper documents to a digital file.' },
    ],
  },
];

const instagram = (code) => `https://www.instagram.com/p/${code}/`;

export const projects = [
  {
    id: 'outdoor-portraits', name: 'Outdoor portraits', category: 'Photography',
    image: 'outdoor-portraits', alt: 'Two people posing outdoors in a collage of three portraits',
    width: 1080, height: 1440, source: instagram('DSW-7hvCEBl'), platform: 'Instagram',
  },
  {
    id: 'printed-jersey', name: 'Custom jersey lettering', category: 'Printing',
    image: 'printed-jersey', alt: 'A yellow jersey heat-pressed with red lettering and the number 15',
    width: 1080, height: 1080, source: instagram('CtwjItVoZHQ'), platform: 'Instagram',
  },
  {
    id: 'birthday-portrait', name: 'Birthday portrait', category: 'Photography',
    image: 'birthday-portrait', alt: 'Birthday portrait in front of blue balloons and space-themed decorations',
    width: 1080, height: 1080, source: instagram('C_sDujCiuiS'), platform: 'Instagram',
  },
  {
    id: 'anniversary-summary', name: 'Anniversary Summary', category: 'Videography',
    image: 'anniversary-film', alt: 'Guests walking together in a frame from the anniversary film',
    width: 480, height: 270, source: 'https://www.youtube.com/watch?v=NvPgv0UYegY',
    platform: 'YouTube', video: 'NvPgv0UYegY',
  },
  {
    id: 'camera-set', name: 'Behind the camera', category: 'Videography',
    image: 'camera-set', alt: 'Vow Multimedia cameras and lighting equipment set up to film an event',
    width: 1080, height: 1440, source: instagram('DPUdmWuiIFZ'), platform: 'Instagram',
  },
  {
    id: 'business-sign', name: 'Outdoor business signage', category: 'Printing',
    image: 'business-sign', alt: 'Printed roadside sign for Lekwa Hatchery and Poultry',
    width: 600, height: 600, source: business.catalog, platform: 'WhatsApp catalogue',
  },
  {
    id: 'studio-exterior', name: 'The Vow studio', category: 'Studio',
    image: 'studio-exterior', alt: 'Vow Multimedia storefront with a hand-painted mural showing its services',
    width: 1080, height: 838, source: instagram('CtJFvFIId8g'), platform: 'Instagram',
  },
];
