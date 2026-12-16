import React from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowDownRight,
  FiArrowRight,
  FiHeart,
  FiRefreshCw,
  FiTruck,
} from 'react-icons/fi'

const values = [
  {
    icon: FiHeart,
    title: 'Made for real life',
    description:
      'Comfortable, versatile pieces designed to move with you from slow mornings to full days.',
  },
  {
    icon: FiRefreshCw,
    title: 'Less, but better',
    description:
      'We focus on the details that matter: thoughtful fits, easy-to-wear styles, and lasting quality.',
  },
  {
    icon: FiTruck,
    title: 'A better experience',
    description:
      'From finding your new favorite to getting it at your door, shopping should feel simple.',
  },
]

export default function About() {
  return (
    <main className="bg-[#f7f6f2] text-[#20231f]">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">
        <div className="max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#71805d]">
            A little about us
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Good things
            <br />
            <span className="font-serif italic font-normal text-[#71805d]">
              feel like you.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#666a62] sm:text-lg sm:leading-8">
            We believe getting dressed should be the easy part. So we bring
            together everyday styles that feel good, fit your life, and help you
            show up as yourself.
          </p>
          <Link
            to="/product"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#20231f] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#71805d] focus:outline-none focus:ring-2 focus:ring-[#71805d] focus:ring-offset-2"
          >
            Find your favorites
            <FiArrowRight aria-hidden="true" />
          </Link>
          <div className="mt-12 flex items-center gap-3 text-sm text-[#777a72]">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9d9d0]">
              <FiArrowDownRight aria-hidden="true" />
            </span>
            <span>Scroll to get to know us</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div className="absolute -bottom-4 -left-3 h-2/3 w-2/3 rounded-[2rem] bg-[#dfe3d6] sm:-bottom-5 sm:-left-5" />
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
            alt="Friends enjoying a sunny afternoon together"
            className="relative aspect-[4/3] w-full rounded-[1.5rem] object-cover shadow-sm sm:rounded-[2rem]"
          />
          <div className="absolute -bottom-5 right-4 max-w-[190px] rounded-2xl bg-white p-4 shadow-lg sm:bottom-6 sm:-right-5 sm:p-5">
            <p className="font-serif text-2xl italic text-[#71805d]">
              Wear it your way.
            </p>
            <p className="mt-1 text-xs leading-5 text-[#777a72]">
              Style that starts with you.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e5e4dc] bg-white/70">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:grid-cols-3 sm:px-8 lg:px-12">
          {[
            ['Everyday', 'pieces for wherever life takes you'],
            ['Your style', 'no rules, no one-size-fits-all'],
            ['Feel good', 'from the first click to the first wear'],
          ].map(([title, description]) => (
            <div key={title} className="flex items-start gap-4">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#879375]" />
              <div>
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-[#777a72]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#71805d]">
            Our point of view
          </p>
          <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Everyday style, with a little more thought.
          </h2>
        </div>
        <div className="max-w-2xl">
          <p className="text-base leading-7 text-[#666a62] sm:text-lg sm:leading-8">
            What you wear is part of your everyday story. We are here to make
            choosing what comes next feel inspiring, not complicated. Explore
            pieces for different moods, moments, and versions of you—and make
            them your own.
          </p>
          <p className="mt-5 text-base leading-7 text-[#666a62] sm:text-lg sm:leading-8">
            No pressure to keep up. No need to fit a mold. Just a welcoming
            place to find something that feels right.
          </p>
        </div>
      </section>

      <section className="bg-[#e9ebe3]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mb-10 max-w-xl sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#71805d]">
              What matters to us
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              The little things add up.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#d9ddd1] bg-[#f7f6f2] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e5e8de] text-[#71805d]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium tracking-widest text-[#9a9d94]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#72766d]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] bg-[#20231f] p-7 text-white sm:rounded-[2rem] sm:p-10 md:flex-row md:items-center lg:px-14 lg:py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c5cfb9]">
              Your next favorite is waiting
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Come find your kind of style.
            </h2>
          </div>
          <Link
            to="/product"
            className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#20231f] transition hover:bg-[#dfe3d6] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#20231f]"
          >
            Explore the collection
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
