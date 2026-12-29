import Container from "../../components/layout/Container";
import Section from "../../components/layout/Section";

export default function OurProduct() {
  return (
    <Section className="pt-32 pb-20 min-h-[70vh]">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Our Product
          </h1>
          <p className="text-base md:text-lg text-slate-600">
            Product details coming soon.
          </p>
        </div>
      </Container>
    </Section>
  );
}
