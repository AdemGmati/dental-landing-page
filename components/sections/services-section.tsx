import Image from "next/image";
import { ArrowIcon, Container, SectionMeta } from "./shared";

const services = [
  { title: "Dental cleaning", text: "A fresh start for your smile. We gently remove plaque and tartar while helping you keep your teeth and gums healthy between visits.", icon: "/icons/Perfect_teeth_icon.png" },
  { title: "Teeth whitening", text: "Brighten your smile with a personalised whitening plan designed around your comfort and the natural shade of your teeth.", icon: "/icons/Tooth_whitening_icon.png" },
  { title: "Dental alignment", text: "Thoughtful orthodontic care to bring your teeth into balance and make everyday smiling feel effortless.", icon: "/icons/Braces-icon.png" },
  { title: "Restorative care", text: "Repair and protect damaged teeth with modern, natural-looking treatments made to last.", icon: "/icons/Insurance_icon.png" },
];

export function ServicesSection() {
  return <section id="services" className="bg-[#fbfaf7] py-20 sm:py-28"><Container>
    <SectionMeta eyebrow="A brighter kind of care" index="01 / WHAT WE DO" />
    <div className="mt-10 mb-10 flex flex-col gap-5 sm:mt-12 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"><h2 className="text-5xl leading-[1.02] font-medium tracking-[-.05em] sm:text-6xl lg:text-[66px]">Good care.<br /><em className="font-serif text-[#649db0]">Great smiles.</em></h2><p className="max-w-[380px] text-[15px] leading-7 text-[#343a3b] sm:mb-1">All the care your smile needs, in one calm and considered place. Let’s find what feels right for you.</p></div>
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">{services.map((service, index) => <article key={service.title} className="flex min-h-[250px] flex-col rounded-2xl border border-[#e8eeee] bg-[#eef4f6] p-5 transition hover:-translate-y-1 hover:bg-[#e9f1f1] sm:min-h-[280px] sm:p-6"><div className="flex items-center justify-between"><span className="text-[11px] tracking-widest text-[#718083]">0{index + 1}</span><span className="grid h-11 w-11 place-items-center rounded-full bg-white"><Image src={service.icon} alt="" width={34} height={34} /></span><a href="#contact" aria-label={`Ask about ${service.title}`} className="grid h-9 w-9 place-items-center rounded-full border border-[#cddcde] text-[#6097a8]"><ArrowIcon /></a></div><h3 className="mt-7 mb-3 text-xl font-semibold tracking-tight">{service.title}</h3><p className="mb-5 text-sm leading-6 text-[#343a3b]">{service.text}</p><a className="mt-auto text-sm font-bold" href="#contact">Discover treatment <span className="ml-1 text-lg text-[#649db0]">↗</span></a></article>)}</div>
    <div className="mt-7 flex items-center justify-between border-t border-[#dce5e5] pt-4 text-sm"><span>Care for every chapter of your smile.</span><a href="#contact" aria-label="Book a consultation" className="grid h-10 w-10 place-items-center rounded-full border border-[#c9d5d7] text-[#649db0]"><ArrowIcon /></a></div>
  </Container></section>;
}
