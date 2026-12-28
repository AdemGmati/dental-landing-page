import Image from "next/image";
import { Container, Eyebrow } from "./shared";

export function VisitSection() {
  return (
    <section id="visit" className="bg-[#fbfaf7] py-20 sm:py-28">
      <Container>
        {/* Header / Intro */}
        <div className="mb-7 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Your happy place</Eyebrow>
            <h2 className="text-5xl font-medium leading-[1.02] tracking-[-.05em] sm:text-[54px]">
              Come on in.
              <br />
              <em className="font-serif text-[#649db0]">Feel at home.</em>
            </h2>
          </div>

          <p className="max-w-[400px] text-[15px] leading-7 text-[#343a3b]">
            Our studio is designed to make you exhale. Soft light, thoughtful
            details, and a warm welcome from the moment you arrive.
          </p>
        </div>

        {/* Image Banner */}
        <div className="relative h-[390px] overflow-hidden rounded-2xl bg-[#d2dddc] sm:h-[560px] lg:h-[640px]">
          <Image
            src="/images/image.png"
            alt="A bright, modern dental treatment room"
            fill
            sizes="100vw"
            className="object-cover object-[center_44%] brightness-[.84] saturate-[.78]"
          />

          <div className="absolute bottom-5 left-5 text-sm text-white">
            <span className="mr-3 text-xs text-[#b5d4da]">01</span>
            A space made for feeling good
          </div>
        </div>
      </Container>
    </section>
  );
}