"use client"

import React, { useState } from "react"
import Image from "next/image"
import { usePathname, useSearchParams } from "next/navigation"
import { Phone } from "lucide-react"
import { Link } from "next-view-transitions"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import { Button } from "./ui/button"

const Navbar = () => {
  const pathname = usePathname()

  const [navOpen, setNavOpen] = useState(false)
  return (
    <nav className="fixed top-0 z-10 w-full border-b bg-background">
      <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between p-3">
        <Link href={"/"}>
          <Image
            src={siteConfig.logo}
            width={1000}
            className="w-16 lg:w-20"
            height={1000}
            priority
            alt="dougs tractor works logo"
          />
        </Link>
        <button
          onClick={() => setNavOpen((prev) => !prev)}
          data-collapse-toggle="navbar-default"
          type="button"
          className="inLinkne-flex focus:outLinkne-none h-10 w-10 items-center justify-center rounded-lg p-2 text-sm text-gray-500 hover:bg-gray-100 focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600 md:hidden"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="h-5 w-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <div
          className={cn(
            navOpen ? "block w-full" : "hidden w-full md:block md:w-auto"
          )}
          id="navbar-default"
        >
          <ul className="mt-4 flex flex-col space-y-10 rounded-lg border border-gray-100 bg-gray-50 p-4  dark:border-gray-700 dark:bg-gray-800 md:mt-0 md:flex-row md:space-x-10 md:space-y-0 md:border-0 md:bg-white md:p-0 md:dark:bg-gray-900 rtl:space-x-reverse">
            <Link
              className={cn(pathname === "/" && " font-semibold text-primary")}
              href={"/"}
              onClick={() => setNavOpen(false)}
            >
              Home
            </Link>
            <Link
              className={cn(
                pathname === "/about" && " font-semibold text-primary"
              )}
              href={"/about"}
              onClick={() => setNavOpen(false)}
            >
              About
            </Link>
            <Link
              className={cn(
                pathname === "/#services" && " font-semibold text-primary"
              )}
              href={"/#services"}
              onClick={() => setNavOpen(false)}
            >
              Services
            </Link>
            <Link
              className={cn(
                pathname === "/gallery" && " font-semibold text-primary"
              )}
              href={"/gallery"}
              onClick={() => setNavOpen(false)}
            >
              Gallery
            </Link>
            <Link
              className={cn(
                pathname === "/#faq" && " font-semibold text-primary"
              )}
              href={"/#faq"}
              onClick={() => setNavOpen(false)}
            >
              FAQ
            </Link>
          </ul>
          <Link
            className="mt-4 flex md:hidden"
            href={`tel:${siteConfig.links.tel}`}
          >
            <Button className="bg-primary text-base text-white">
              {siteConfig.links.tel}
            </Button>
          </Link>
        </div>
        <Link className="hidden md:block" href={`tel:${siteConfig.links.tel}`}>
          <Button className="gap-2 bg-primary text-base font-bold text-white">
            <Phone />
            {siteConfig.links.tel}
          </Button>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
