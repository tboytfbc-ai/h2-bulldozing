import { useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InquiryForm } from "./components/InquiryForm";
import { Process } from "./components/Process";
import { Services } from "./components/Services";

export default function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  function handleSelectService(service: string) {
    setSelectedServices((current) =>
      current.includes(service) ? current : [...current, service],
    );
    window.setTimeout(() => {
      document.getElementById("service-needed")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 50);
  }

  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main id="main">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <Process />
        <InquiryForm selectedServices={selectedServices} />
      </main>
      <Footer />
    </div>
  );
}
