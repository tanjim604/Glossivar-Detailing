"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Quote, Star } from 'lucide-react';

const GOOGLE_PROFILE_URL = 'https://maps.app.goo.gl/MCVc9N6aNdGGfWrS9';
const SLIDE_INTERVAL_MS = 5000;

// Copied from the Google Business Profile. Keep each reviewer's wording as written.
// To add a review, add an entry here. All entries are shown with 5 stars.
const reviews = [
  {
    name: "Let's Move Studio",
    text: `Absolutely fantastic experience with Glossiva Detailing!

Two young guys showed up at my home and spent almost four hours working on my vehicle. Their mobile service made everything so convenient — all they needed was access to a regular water tap and power.

They detailed the interior from top to bottom, paying attention to every little detail. They even found a random photo tucked under a seat and made sure to return it to me. That little extra touch really says a lot about their character!

These guys are hardworking, professional, and clearly take pride in what they do. It’s great to see young entrepreneurs putting so much effort into building a top-notch local small business.

Thanks, guys! You did an amazing job, and you genuinely made my day. I’ll definitely be recommending Glossiva to others! 🚗👏`,
  },
  {
    name: 'Danielle Vanderhorst',
    text: 'I took a chance on a random Instagram ad and I was NOT disappointed. When they rolled up they pulled out all the bells and whistles and I couldn’t believe it. People passing by were asking for their cards!!! I have a dog and toddler and we are such an active family and they made my car brand new. Couldn’t believe it. Please. Hire them. Amazing!!! They deserve the business.',
  },
  {
    name: 'Chloe Faith',
    text: 'They did an absolute fantastic job detailing my SUV! I have never seen my car this clean before, and there was quite a bit of dog hair in there. Being 9 months pregnant, I wanted to bring our baby home in a sparkling clean vehicle and they made sure that happened. They were so nice and kind and a pleasure to have. If you’re looking for someone to detail your vehicle, these are your guys!!',
  },
  {
    name: 'Meredith C-Q',
    text: `Great experience and affordable prices for a full detail!! Inside and out!
With children you sometimes fall behind on keeping your vehicle clean so I am very pleased with this experience
100% would recommend to anyone who needs a vehicle detailed`,
  },
  {
    name: 'finlooper',
    text: 'Tianjin and Rowza did such a great job on my SUV. I have two very large dogs and they had left their mark (lots of fur) all over the vehicle. These guys did an excellent job getting rid of it all and making it sparkle. They were on time and finished in the time they predicted. Thank you so much!',
  },
  {
    name: 'Maria Venerao',
    text: 'Glossiva Detailing did an amazing job on my vehicle! With kids, there were definitely lots of little sticky messes hiding in places I didn’t even realize 😂 They got every last one and paid so much attention to the little details. My car looks, feels, and smells brand new again! ✨ plus price was very fair!',
  },
  {
    name: 'Chase With Glasses',
    text: 'These guys did an amazing job with my older car and my dad’s newer bronco. I never gave the interior the love it needed when I bought my car, but holy crap did they do a great job making it look new again! I don’t have any before photos (definitely should have got some), but I’m not lying when it looks entirely new again 😂',
  },
  {
    name: 'Varun Rajasekharan',
    text: 'The lads did a fantastic job detailing my car for a great price. They took their time to ensure cleaning the gaps and crevices. They were polite, on time and responsive throughout. Highly recommended and encourage all to try them out.',
  },
  {
    name: 'MD Amid',
    text: 'Absolutely amazing service! I had my SUV interior detailed by Glossiva Detailing in Kamloops, and the results were unbelievable. They removed all the pet hair, cleaned every inch of the carpets and seats, and made the interior look and smell like new. Their attention to detail and professionalism really stood out. If you’re looking for car detailing in Kamloops, interior detailing, pet hair removal, or deep cleaning, I highly recommend Glossiva. Definitely the best detailing service in Kamloops. I’ll be back again!',
  },
  {
    name: 'Mohammad Bahauddi Rakib',
    text: 'Excellent experience with Glossiva Detailing! They came to my location in Kamloops and did a full interior detail on my vehicle. The carpets were shampooed, the seats looked fresh, and all the pet hair was completely removed. Great communication, fair pricing, and outstanding results. Highly recommend them for anyone needing car detailing, interior detailing, or pet hair removal in Kamloops.',
  },
  {
    name: 'Talia Baptiste',
    text: 'The Glossiva team did an exceptional job! thank you for accommodating me on short notice and resetting my SUV for winter! I recommend this detailing service. good price for a good job!',
  },
  {
    name: 'Samir Fehst',
    text: 'Service was amazing! Very impressed and easy to work with! Recommend to anyone looking for a great detail at an amazing price!',
  },
  {
    name: 'Tracey Mounsey',
    text: 'A fantastic job ! My vehicle hasn’t looked this good since I bought it .',
  },
  {
    name: 'Jackie Johnston',
    text: 'They just detailed the inside of my car, they did an AMAZING job 👏',
  },
  {
    name: 'WILSON ANDEM',
    text: 'Punctual, professional and did a great job.',
  },
  {
    name: 'Michele Watkins',
    text: 'Thank you. You guys did a great job.',
  },
  {
    name: 'Muktar Subair',
    text: 'Very reliable and good at it',
  },
];

const controlClass =
  'w-11 h-11 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md hover:bg-amber-400 hover:text-slate-950 transition';

const avatarColors = ['from-emerald-700 to-teal-500', 'from-amber-600 to-amber-400', 'from-teal-800 to-cyan-600', 'from-slate-700 to-slate-500'];

function GoogleLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M47 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 7.2-10.4 7.2-17.7z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function Stars({ className }: { className: string }) {
  return (
    <div role="img" aria-label="5 out of 5 stars" className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`${className} text-amber-400 fill-amber-400`} />
      ))}
    </div>
  );
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export default function Reviews() {
  const trackRef = useRef<HTMLUListElement>(null);
  // Visitors who ask their device for reduced motion start with sliding paused.
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const isPlaying = playChoice ?? !prefersReducedMotion;
  const [isEngaged, setIsEngaged] = useState(false);
  const [progress, setProgress] = useState(0);

  // Move one card forward or back, wrapping around at either end.
  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;

    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    const end = track.scrollWidth - track.clientWidth;

    if (direction === 1 && track.scrollLeft >= end - 1) track.scrollTo({ left: 0, behavior: 'smooth' });
    else if (direction === -1 && track.scrollLeft <= 1) track.scrollTo({ left: end, behavior: 'smooth' });
    else track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const updateProgress = () => {
    const track = trackRef.current;
    if (!track) return;
    const end = track.scrollWidth - track.clientWidth;
    setProgress(end > 0 ? Math.min(track.scrollLeft / end, 1) : 0);
  };

  useEffect(() => {
    if (!isPlaying || isEngaged) return;
    const timer = setInterval(() => slide(1), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isEngaged]);

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 border border-emerald-800/40 shadow-2xl shadow-emerald-950/30 px-4 sm:px-10 py-12 sm:py-16">
      <div className="absolute -top-32 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative">
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-3 bg-white rounded-full pl-3 pr-4 py-2 shadow-lg">
          <GoogleLogo className="w-5 h-5" />
          <span className="text-xs font-bold text-slate-800">Google Reviews</span>
          <Stars className="w-3.5 h-3.5" />
        </div>
        <h2 id="reviews-heading" className="text-3xl sm:text-5xl font-black tracking-tight text-white mt-6">
          What Our{' '}
          <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
            Customers Say
          </span>
        </h2>
        <p className="text-emerald-100/70 text-sm sm:text-lg mt-3">Real words from people whose rides we&apos;ve detailed.</p>
      </div>

      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Customer reviews"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setIsEngaged(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setIsEngaged(false)}
        onTouchStart={() => setIsEngaged(true)}
        onTouchEnd={() => setIsEngaged(false)}
        onTouchCancel={() => setIsEngaged(false)}
        onFocus={() => setIsEngaged(true)}
        onBlur={() => setIsEngaged(false)}
        onScroll={updateProgress}
        className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review, index) => (
          <li
            key={review.name}
            className="snap-start shrink-0 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] relative flex flex-col p-6 sm:p-7 bg-white rounded-3xl shadow-xl transition-transform duration-300 hover:-translate-y-1"
          >
            <Quote aria-hidden="true" className="absolute top-5 right-5 w-12 h-12 text-emerald-100 fill-emerald-100" />
            <div className="relative mb-4">
              <Stars className="w-5 h-5" />
            </div>
            {/* Long reviews scroll inside the card so every card stays the same height. */}
            <blockquote className="relative h-48 overflow-y-auto pr-1 pb-8 [mask-image:linear-gradient(to_bottom,black_75%,transparent)] text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {review.text}
            </blockquote>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
              <div aria-hidden="true" className={`w-11 h-11 shrink-0 rounded-full bg-gradient-to-br ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-black`}>
                {review.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-extrabold text-slate-900 truncate">{review.name}</div>
                <div className="text-xs text-slate-500">Google review</div>
              </div>
              <GoogleLogo className="w-5 h-5 shrink-0" />
            </div>
          </li>
        ))}
      </ul>

      <div aria-hidden="true" className="max-w-xs mx-auto h-1 mt-6 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-[width] duration-300"
          style={{ width: `${10 + progress * 90}%` }}
        />
      </div>

      <div className="flex justify-center gap-3 mt-6">
        <button type="button" onClick={() => slide(-1)} aria-label="Previous review" className={controlClass}>
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setPlayChoice(!isPlaying)}
          aria-label={isPlaying ? 'Pause auto sliding' : 'Start auto sliding'}
          className={controlClass}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button type="button" onClick={() => slide(1)} aria-label="Next review" className={controlClass}>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="text-center mt-8">
        <a
          href={GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm sm:text-base font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition"
        >
          See all reviews on Google <ExternalLink className="w-4 h-4" />
        </a>
      </div>
      </div>
      </div>
    </section>
  );
}
