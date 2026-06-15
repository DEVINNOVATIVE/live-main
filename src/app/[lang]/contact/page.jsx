import StayInformed from "@/components/sections/about/StayInformed";
import ContactFooter from "@/components/sections/contact/ContactFooter";
import ContactMain from "@/components/sections/contact/ContactMain";

const ContactPage = () => {
  return (
    <div className="max-w-screen flex flex-col gap-10 overflow-hidden">
      <ContactMain />
      <ContactFooter />
      <StayInformed />
    </div>
  );
};

export default ContactPage;
