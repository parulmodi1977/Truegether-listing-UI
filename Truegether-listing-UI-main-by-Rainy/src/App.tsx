import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import ListingDetailsPage from "@/pages/ListingDetailsPage";
import ReviewPurchasePage from "@/pages/ReviewPurchasePage";
import OrderConfirmationPage from "@/pages/OrderConfirmationPage";
import PricingPage from "@/pages/PricingPage";
import ContactUsPage from "@/pages/ContactUsPage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import AboutUsPage from "@/pages/AboutUsPage";
import SellPage from "@/pages/SellPage";
import LearnMorePage from "@/pages/LearnMorePage";
import UploadFilePage from "@/pages/UploadFilePage";
import PressPage from "@/pages/PressPage";

type Page = "listing" | "review" | "confirmation" | "pricing" | "contact" | "how-it-works" | "about" | "sell" | "learn-more" | "upload-file" | "press";

function App() {
  const [page, setPage] = useState<Page>("listing");

  return (
    <MainLayout onNavigate={(p) => setPage(p as Page)}>
      {page === "listing" && (
        <ListingDetailsPage
          onBuyNow={() => setPage("review")}
          onAddToCart={() => setPage("review")}
        />
      )}
      {page === "review" && (
        <ReviewPurchasePage
          onBack={() => setPage("listing")}
          onOrderPlaced={() => setPage("confirmation")}
        />
      )}
      {page === "confirmation" && (
        <OrderConfirmationPage />
      )}
      {page === "pricing" && (
        <PricingPage onBack={() => setPage("listing")} />
      )}
      {page === "contact" && (
        <ContactUsPage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "how-it-works" && (
        <HowItWorksPage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "about" && (
        <AboutUsPage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "sell" && (
        <SellPage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "learn-more" && (
        <LearnMorePage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "upload-file" && (
        <UploadFilePage onBack={() => setPage("learn-more")} onNavigate={(p) => setPage(p as Page)} />
      )}
      {page === "press" && (
        <PressPage onBack={() => setPage("listing")} onNavigate={(p) => setPage(p as Page)} />
      )}
    </MainLayout>
  );
}

export default App;
