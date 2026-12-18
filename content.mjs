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
    id: 'media', name: 'Media production', album: 'behind-the-camera',
    summary: 'Event photography, videography and portraits for the moments you want to keep.',
    items: [
      { name: 'Event photography', price: 'R850', unit: 'from', detail: 'Coverage for celebrations, functions and gatherings.' },
      { name: 'Event videography', price: 'R1,500', unit: 'from', detail: 'Event filming with an edited highlight video.' },
      { name: 'Portrait session', price: 'R450', unit: 'from', detail: 'Individual, couple and family portraits.' },
    ],
  },
  {
    id: 'printing', name: 'Printing & design', album: 't-shirts',
    summary: 'Custom heat-pressed apparel, posters and graphics for occasions, teams and businesses.',
    items: [
      { name: 'Custom T-shirt printing', price: 'R150', unit: 'from', detail: 'Heat-press printing for personal, team and business apparel.' },
      { name: 'Poster printing', price: 'R35', unit: 'from', detail: 'Print posters for events, promotions and notices.' },
      { name: 'Graphic design', price: 'R200', unit: 'from', detail: 'Artwork for posters, flyers and print projects.' },
    ],
  },
  {
    id: 'cafe', name: 'Internet café', album: 'internet-cafe',
    summary: 'Internet access and everyday document services at our Driekop studio.',
    items: [
      { name: 'Internet access', price: 'R20', unit: 'per hour', detail: 'Browse, email and work online.' },
      { name: 'Black & white printing', price: 'R3', unit: 'per page', detail: 'A4 printing for documents and forms.' },
      { name: 'Colour printing', price: 'R8', unit: 'per page', detail: 'A4 colour printing for files and documents.' },
      { name: 'Scanning', price: 'R5', unit: 'per page', detail: 'Scan paper documents to a digital file.' },
    ],
  },
];

export const anniversaryFilm = {
  id: 'anniversary-summary', name: 'Anniversary Summary', category: 'Videography',
  image: 'anniversary-film', alt: 'Guests walking together in a frame from the anniversary film',
  width: 824, height: 464, source: 'https://www.youtube.com/watch?v=NvPgv0UYegY', video: 'NvPgv0UYegY',
};

export const story = {
  founder: 'Promise Mokwala',
  location: 'Maelwane Section, Ga Mongatane, Driekop',
  start: 2008,
  studio: 2023,
  summary: 'Promise Mokwala started Vow Multimedia in 2008 while he was still in high school. From graduation photos and small parties, he grew the business into a studio for weddings, events, portraits and printing.',
};
