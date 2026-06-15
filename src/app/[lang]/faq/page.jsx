import PrimaryButton from "@/components/buttons/PrimaryButton";
import FaqForm from "@/components/forms/FaqForm";
import StayInformed from "@/components/sections/about/StayInformed";
import FaqMain from "@/components/sections/faq/FaqMain";
import FaqQuestions from "@/components/sections/faq/FaqQuestions";

const FaqPage = () => {
  return (
    <div className="max-w-screen flex h-full flex-col items-center overflow-hidden">
      <FaqMain />
      <div className="grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[7fr_3fr]">
        <FaqQuestions />
        <FaqForm />
      </div>
      <StayInformed />
    </div>
  );
};

export default FaqPage;
