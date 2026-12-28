import Image from "next/image";
import { SiteHeader } from "./site-header";
import { Container } from "./shared";

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-[700px] h-svh max-h-[1040px] items-stretch overflow-hidden bg-[#253b40] text-white">
      <Image src="/images/Hero_Image.png" alt="A relaxed patient enjoying her bright smile" fill priority sizes="100vw" className="object-cover object-[center_42%] saturate-[.78]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,20,23,.42)_0%,rgba(12,24,27,.2)_54%,rgba(10,20,24,.16)_100%),linear-gradient(0deg,rgba(8,20,23,.3),transparent_65%)]" />
      <Container className="relative z-10 flex flex-col">
        <SiteHeader />
        <div className="mt-auto mb-[5.5%] max-w-[1200px] pb-1 sm:mb-[6.5%]">
          <h1 className="text-[clamp(2.35rem,4.3vw,4.8rem)] leading-[1.04] font-semibold tracking-[-.045em] sm:leading-[1.12]">Have a <em className="font-serif font-normal tracking-[-.05em]">shining</em> smile<br />with our modern methods</h1>
          <p className="mt-5 mb-5 max-w-[900px] text-sm leading-relaxed text-white sm:mt-7 sm:mb-7 sm:text-[clamp(1rem,1.1vw,1.2rem)]">The health of your smile is our mission. We offer personalised treatments, cutting-edge technology, and a welcoming environment to make you feel safe at all times. Book your appointment today and rediscover the joy of smiling.</p>
          <div className="flex flex-wrap gap-2.5 sm:gap-[18px]"><a className="inline-flex items-center gap-3 rounded-full bg-[#659fb3] px-5 py-3.5 text-[13px] font-semibold transition hover:bg-[#50899b] sm:px-[31px] sm:py-[18px] sm:text-lg" href="#contact">Book Appointment</a><a className="inline-flex items-center rounded-full border border-white bg-white/10 px-5 py-3.5 text-[13px] font-semibold transition hover:bg-white/20 sm:px-[31px] sm:py-[18px] sm:text-lg" href="#services">Services</a></div>
        </div>
      </Container>
      <a href="#services" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[9px] uppercase tracking-[.14em] text-white/70 md:flex"><span className="h-7 w-px bg-white/60" />Scroll to discover</a>
    </section>
  );
}
