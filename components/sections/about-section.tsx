import Image from "next/image";
import { ArrowIcon, Container, SectionMeta } from "./shared";

export function AboutSection() {
  return (
    <section id="clinic" className="bg-[#f3f5f2] py-20 sm:py-28">
      <Container>
        <SectionMeta
          eyebrow="The people behind your smile"
          index="02 / MEET YOUR DENTIST"
        />

        <div className="mt-9 grid items-center gap-9 sm:mt-14 lg:grid-cols-2 lg:gap-[11%]">
          {/* Dentist Image */}
          <div className="relative h-[440px] overflow-hidden rounded-2xl bg-[#d5e2e4] sm:h-[580px]">
            <Image
              src="/images/doctor.webp"
              alt="Dr. Elias Amari, your dentist"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="object-cover object-[38%_center]"
            />

            <span className="absolute bottom-4 left-4 bg-[#fbfaf7]/95 px-4 py-3 font-serif text-xs italic text-[#42575a]">
              A gentler way to feel good about your smile.
            </span>
          </div>

          {/* Bio & Details */}
          <div>
            <p className="mb-5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em] sm:text-xs">
              <span className="h-px w-6 bg-current" />
              Meet your dentist
            </p>

            <h2 className="mb-6 text-5xl font-medium leading-[1.02] tracking-[-.05em] sm:text-[58px]">
              Care with a
              <br />
              <em className="font-serif text-[#649db0]">human touch.</em>
            </h2>

            <h3 className="mb-4 text-lg font-semibold">
              Dr. Elias Amari <span className="text-[#649db0]">·</span> Lead
              Dentist
            </h3>

            <p className="mb-3 max-w-[470px] text-[15px] leading-7 text-[#343a3b]">
              For Dr. Elias, great dentistry starts with a conversation. He
              takes time to understand what matters to you, explain your options
              clearly, and make a plan that feels right — with comfort and
              confidence at every step.
            </p>

            <p className="mb-6 max-w-[470px] text-[15px] leading-7 text-[#343a3b]">
              A believer in the little details, he brings a calm presence and a
              thoughtful approach to every smile he cares for.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-4 rounded-full bg-[#649db0] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#31535d]"
            >
              Get to know us <ArrowIcon />
            </a>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#d7dfdc] pt-5">
              <div>
                <strong className="text-2xl">
                  1,200<span className="text-[#649db0]">+</span>
                </strong>
                <small className="mt-1 block text-[10px] text-[#454d4e] sm:text-xs">
                  smiles cared for
                </small>
              </div>

              <div>
                <strong className="text-2xl">12</strong>
                <small className="mt-1 block text-[10px] text-[#454d4e] sm:text-xs">
                  years of experience
                </small>
              </div>

              <div>
                <strong className="text-2xl">8</strong>
                <small className="mt-1 block text-[10px] text-[#454d4e] sm:text-xs">
                  ways to care for you
                </small>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}