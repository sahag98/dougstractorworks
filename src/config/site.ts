import { SiteConfig } from "@/types"

import { env } from "@/env.mjs"

const appUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")

export const siteConfig: SiteConfig = {
  name: "Doug's Tractor Works",
  author: "Doug's Tractor Works",
  logo: "/website-logo.png",
  description:
    "Tractor services in Lancaster and Palmdale, CA, including weed abatement, field mowing, grading, hauling, and more",
  keywords: [
    "tractor services",
    "weed abatement",
    "field mowing",
    "grading",
    "hauling",
    "Lancaster",
    "Palmdale",
    "Antelope Valley",
  ],
  url: {
    base: appUrl,
    author: appUrl,
  },
  links: {
    tel: "310-850-9926",
    github: "https://github.com/redpangilinan/next-entree",
  },
  ogImage: `${appUrl}/opengraph.png`,
}
