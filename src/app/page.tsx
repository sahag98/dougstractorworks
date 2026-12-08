import { Link } from "next-view-transitions"

import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import AboutImages from "@/components/about-images"
import FAQ from "@/components/faq"
import QuoteForm from "@/components/quote-form"
import ReelVideo from "@/components/reel-video"
import Services from "@/components/services"
import Testimonials from "@/components/testimonials"

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center">
      <div className="relative flex w-full flex-col items-center justify-center gap-8 px-4 pb-12 pt-28 text-center sm:px-8 sm:pb-16 sm:pt-32 md:px-12 lg:min-h-screen lg:flex-row lg:items-center lg:gap-10 lg:px-24 lg:py-28 xl:px-40">
        <section className="flex w-full flex-col items-start justify-start gap-4 lg:flex-1">
          <h1 className="text-start text-4xl font-bold sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-[42rem] text-start leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            {siteConfig.description}.
          </p>
          <div className="flex w-full flex-col items-stretch gap-4 sm:items-start lg:flex-row">
            {/* <Link
              href={`tel:${siteConfig.links.tel}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-11/12 animate-buttonheartbeat cursor-pointer text-base font-bold md:w-fit"
              )}
            >
              Get A Quote
            </Link> */}
            <Link
              href={"/gallery"}
              className={cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "w-full cursor-pointer text-sm font-semibold sm:w-fit lg:text-lg"
              )}
            >
              View our Best Work
            </Link>
          </div>
        </section>
        <div className="flex w-full flex-col items-center gap-8 sm:flex-row sm:items-start lg:contents">
          <ReelVideo
            src="/reels/general.mp4"
            label="Doug's Tractor Works on the job"
            className="aspect-[9/16] h-auto w-full shrink-0 rounded-lg shadow-lg sm:h-[min(62vh,440px)] sm:w-auto lg:h-[min(70vh,520px)]"
          />
          <section className="w-full sm:min-w-0 sm:flex-1" id="quote">
            <QuoteForm />
          </section>
        </div>
      </div>

      <div className="flex w-full flex-col items-center justify-between gap-8 bg-primary/25 px-4 py-12 text-foreground sm:px-8 md:flex-row md:items-center md:gap-10 md:px-12 md:py-20 lg:px-40 lg:py-32">
        <section className="flex w-full flex-col items-start gap-3 md:w-1/2">
          <h3 className="text-lg font-medium">About</h3>
          <h2 className="w-full text-2xl font-semibold sm:text-4xl lg:text-5xl">
            Welcome to Doug&apos;s Tractor Works
          </h2>
          <p className="text-lg font-medium lg:text-xl">
            Your Affordable Go-To for All Things Tractor.
          </p>
          <p className="w-full lg:w-2/3">
            We specialize in providing comprehensive tractor services to meet
            all your agricultural and land management needs
          </p>
          <Link
            href={"/about"}
            className="mt-3 font-bold text-primary underline"
          >
            Learn More
          </Link>
        </section>
        <AboutImages />
      </div>
      <Services />
      <Testimonials />
      <FAQ />
    </main>
  )
}
