import { ArrowIcon, Container, Eyebrow } from "./shared";
import { BookingForm } from "./booking-form";

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#fbfaf7] py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 rounded-[24px] bg-[#29464e] p-6 text-white sm:p-10 lg:grid-cols-[.8fr_1fr] lg:gap-12 lg:p-12">
          <div className="self-center">
            <Eyebrow light>We’re right here</Eyebrow>
            <h2 className="mb-5 text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Let’s talk about
              <br />
              your smile.
            </h2>
            <p className="max-w-[440px] text-base leading-7 text-white/85">
              We are here to answer your questions and help you plan your next visit. Send us a note and our team will get back to you.
            </p>
            <a href="mailto:hello@lumidental.example" className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4">
              hello@lumidental.example <ArrowIcon />
            </a>
          </div>
          <BookingForm />
        </div>
      </Container>
    </section>
  );
}
