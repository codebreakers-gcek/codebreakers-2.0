import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

import NotFoundContent, { NOT_FOUND_STAGE_CLS } from "./NotFoundContent";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className={NOT_FOUND_STAGE_CLS}>
        <NotFoundContent />
      </main>
      <Footer />
    </div>
  );
}
