"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProductShowcase from "@/components/ProductShowcase";
import ProductModal from "@/components/ProductModal";
import HowWeMakeIt from "@/components/HowWeMakeIt";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import { WineProduct } from "@/types/wine";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<WineProduct | null>(null);
  const [preselectedWine, setPreselectedWine] = useState<string>("");

  // Handle opening order form with a specific wine selected
  const handleOrderProduct = (wineName: string) => {
    setSelectedProduct(null); // Close modal if open
    setPreselectedWine(wineName);
    
    // Smooth scroll to order section
    const orderSection = document.getElementById("order");
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SmoothScroll>
      <LoadingScreen />
      
      {/* Structural layout pages */}
      <Navbar />
      
      <Hero />
      <ProductShowcase 
        onSelectProduct={setSelectedProduct} 
        onOrderProduct={handleOrderProduct} 
      />

      <Story />
      <WhyChooseUs />
      
      <HowWeMakeIt />
      <Gallery />
      <Testimonials />
      <FAQ />
      
      <OrderForm 
        preselectedWine={preselectedWine} 
        onWineSelected={setPreselectedWine} 
      />
      
      <Footer />

      {/* Details Popup Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOrder={handleOrderProduct}
      />
    </SmoothScroll>
  );
}
