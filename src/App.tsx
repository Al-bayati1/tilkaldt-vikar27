import { useEffect } from "react";
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { PrototypeBar } from "@/components/PrototypeBar";
import { Toaster } from "@/components/Toast";
import Bemanding from "@/pages/Bemanding";
import Driftscenter from "@/pages/Driftscenter";
import NotFound from "@/pages/NotFound";
import PartnerApp from "@/pages/PartnerApp";
import VikarApp from "@/pages/VikarApp";

// Normalt bruges almindelige adresser (/bemanding). Når prototypen udgives som én
// indlejret side, hvor adressen ikke kan ændres, styres siden i stedet af #bemanding.
const EMBEDDED = import.meta.env.MODE === "embedded";
const VIEWS = ["bemanding", "vikar", "partner", "driftscenter"];

function viewFromHash(): string {
  const name = window.location.hash.slice(1);
  return VIEWS.includes(name) ? name : VIEWS[0];
}

function HashSync() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const name = pathname.slice(1);
    if (VIEWS.includes(name) && window.location.hash.slice(1) !== name) window.location.hash = name;
  }, [pathname]);
  useEffect(() => {
    const onHash = () => navigate(`/${viewFromHash()}`);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [navigate]);
  return null;
}

const Pages = () => (
  <>
    <Routes>
      <Route path="/" element={<Navigate to="/bemanding" replace />} />
      <Route path="/bemanding" element={<Bemanding />} />
      <Route path="/vikar" element={<VikarApp />} />
      <Route path="/partner" element={<PartnerApp />} />
      <Route path="/driftscenter" element={<Driftscenter />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <PrototypeBar />
    <Toaster />
  </>
);

const App = () =>
  EMBEDDED ? (
    <MemoryRouter initialEntries={[`/${viewFromHash()}`]}>
      <HashSync />
      <Pages />
    </MemoryRouter>
  ) : (
    <BrowserRouter>
      <Pages />
    </BrowserRouter>
  );

export default App;
