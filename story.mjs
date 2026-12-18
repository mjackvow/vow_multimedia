import { albumById, photoTag } from './albums.mjs';
import { business, story } from './content.mjs';

const history = albumById('studio-history');
const photo = (id, alt) => ({ ...history.photos.find(item => item.key.split('-')[0] === id), alt });
const earlyCamera = photo('55560529', 'Promise Mokwala with a tripod in a pink event marquee');
const founderPortrait = photo('690634601', 'Promise Mokwala carrying a camera and tripod at an indoor event');

const chapters = [
  {
    date: '2008', title: 'A camera and a way to start',
    text: `${story.founder}, who lives in ${story.location}, started Vow Multimedia in ${story.start} while he was in high school. His first jobs were taking pictures at graduations and a few parties. He kept building the business throughout high school, right up to graduation.`,
    pictures: [earlyCamera, photo('79787378', 'Promise with video equipment'), photo('73513480', 'Working with a camera beside a bride at an event')],
  },
  {
    date: 'Growing the business', title: 'From parties to weddings',
    text: 'As the work grew, Promise bought more equipment and began covering more weddings and other events. He built up his photography and video kit and added backdrops for portrait and family shoots.',
    pictures: [photo('177424857', 'Holding a video camera outdoors'), photo('62518526', 'Promise standing beside a camera at an outdoor job'), photo('177414687', 'Promise with camera equipment on location'), photo('75233445', 'Setting up equipment for a shoot')],
  },
  {
    date: '2023', title: 'A studio of his own',
    text: `In ${story.studio}, Promise got a photo studio. Today, Vow Multimedia provides photography, videography, custom printing and internet café services from its studio in Driekop.`,
    pictures: [photo('64372992', 'The business’s computer and editing setup'), photo('162941779', 'Camera and accessories in an equipment box'), founderPortrait, photo('75418929', 'Promise holding a framed print')],
  },
];

export function aboutPreview() {
  return `<section class="shell section about-preview" id="about">
    <figure class="about-preview-photo">${photoTag(earlyCamera, { full: true })}<figcaption>From the Vow Multimedia archive</figcaption></figure>
    <div class="about-preview-copy">
      <p class="eyebrow">About Me</p>
      <h2>From school events to a studio.</h2>
      <p>${story.summary}</p>
      <a class="button button--outline" href="/about">Read our story <span aria-hidden="true">→</span></a>
    </div>
  </section>`;
}

export function aboutPage() {
  return `<section class="about-hero dark"><div class="shell about-hero-inner">
    <div><p class="eyebrow"><span class="dot"></span> About Me</p><h1>Meet <em>Promise.</em></h1><p>${story.summary}</p></div>
    <figure>${photoTag(founderPortrait, { full: true, eager: true })}<figcaption>${story.founder}, founder of Vow Multimedia</figcaption></figure>
  </div></section>
  <section class="shell section story" aria-label="The Vow Multimedia story">
    ${chapters.map(chapter => `<article class="story-chapter">
      <div class="story-copy"><p class="eyebrow">${chapter.date}</p><h2>${chapter.title}</h2><p>${chapter.text}</p></div>
      <div class="story-photos">${chapter.pictures.map(picture => `<figure>${photoTag(picture, { full: true })}<figcaption>${picture.alt}</figcaption></figure>`).join('')}</div>
    </article>`).join('')}
  </section>`;
}

export function reviews() {
  return `<section id="reviews" class="reviews-band"><div class="shell reviews-inner">
    <div><h2>Customer reviews</h2><p>Worked with Vow Multimedia? Tell us about your experience on Google Maps.</p>
      <p lang="nso">O šomile le Vow Multimedia? Re botše ka tirelo ye o e hweditšego.</p>
    </div>
    <a class="button button--outline" href="${business.maps}" target="_blank" rel="noopener noreferrer">Reviews on Google Maps <span aria-hidden="true">↗</span></a>
  </div></section>`;
}
