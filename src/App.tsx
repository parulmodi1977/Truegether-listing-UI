import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import ListingDetailsPage from "@/pages/ListingDetailsPage";
import ReviewPurchasePage from "@/pages/ReviewPurchasePage";
import OrderConfirmationPage from "@/pages/OrderConfirmationPage";
import PricingPage from "@/pages/PricingPage";
import ContactUsPage from "@/pages/ContactUsPage";
import HowItWorksPage from "@/pages/HowItWorksPage";
import AboutUsPage from "@/pages/AboutUsPage";

type Page = "listing" | "review" | "confirmation" | "pricing" | "contact" | "how-it-works" | "about";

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
    </MainLayout>
  );
}

export default App;
