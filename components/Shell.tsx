import Header from "./Header";
import Footer from "./Footer";
import Chrome from "./Chrome";
import ThemeApplier from "./ThemeApplier";
import WhatsAppButton from "./WhatsAppButton";

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeApplier />
      <Chrome />
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
