import React from 'react'

export default function Footer() {

  let year = new Date;

  let crretnyear = year.getFullYear();

  return (
    <footer className="w-full bg-neutral-primary-soft rounded-base shadow-xs border border-default my-5">
      <div className=" mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm text-body sm:text-center">
          © {crretnyear}{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Flowbite™
          </a>
          . All Rights Reserved.
        </span>

      </div>
    </footer>

  )
}
