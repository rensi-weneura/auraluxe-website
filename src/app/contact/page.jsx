import ContactSection from "@/components/Contact/ContactSection";
import ContactStudiosSection from "@/components/Contact/ContactStudiosSection";

export const metadata = {
  title: "Contact Us | AURA",
  description:
    "Get in touch with the AURA studio team for home decor inquiries, styling, and custom pieces.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection />
      <ContactStudiosSection />
    </main>
  );
}
