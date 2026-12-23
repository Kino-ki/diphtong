"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { useLanguage } from "../language/LangContext";

const STORAGE_KEY = "diphtong:analytics-consent:v1";
type Choice = "accepted" | "rejected";
const ConsentContext = createContext<{ openPreferences: () => void } | null>(
  null,
);

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage();
  const choiceRef = useRef<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [analyticsStarted, setAnalyticsStarted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        choiceRef.current = saved;
        setAnalyticsStarted(saved === "accepted");
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }
    setReady(true);
  }, []);

  const choose = (next: Choice) => {
    const withdrawing = choiceRef.current === "accepted" && next === "rejected";
    let saved = false;
    try {
      localStorage.setItem(STORAGE_KEY, next);
      saved = true;
    } catch {
      // Keep the choice for this page session if storage is unavailable.
    }
    choiceRef.current = next;
    setOpen(false);
    if (next === "accepted") setAnalyticsStarted(true);
    if (withdrawing && saved) window.location.reload();
  };

  const beforeSend = useCallback(
    (
      event: Parameters<
        NonNullable<React.ComponentProps<typeof Analytics>["beforeSend"]>
      >[0],
    ) => (choiceRef.current === "accepted" ? event : null),
    [],
  );

  const french = language === "FR";
  return (
    <ConsentContext.Provider value={{ openPreferences: () => setOpen(true) }}>
      {children}
      {ready && analyticsStarted && <Analytics beforeSend={beforeSend} />}
      {ready && open && (
        <aside
          aria-label={
            french ? "Préférences de confidentialité" : "Privacy preferences"
          }
          className="consent-banner fixed bottom-0 left-2 z-[100] w-full border border-wlite/60 bg-diphblack p-5 text-wlite shadow-xl md:w-[65vw] md:max-w-3xl md:p-6"
        >
          <p className="font-urbanistr text-sm leading-relaxed md:text-base">
            {french
              ? "Nous utilisons des outils d’analyse pour mieux comprendre comment notre site est utilisé. Consultez notre "
              : "We use analytics tools to understand how our website is used. Read our "}
            <Link
              href="/privacypolicy"
              className="underline underline-offset-2"
            >
              {french ? "politique de confidentialité" : "privacy policy"}
            </Link>
            {french
              ? " pour en savoir plus. Vous pouvez modifier vos préférences à tout moment depuis le pied de page."
              : " to learn more. You can change your preferences at any time from the footer."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {(["accepted", "rejected"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => choose(value)}
                className="border border-wlite/70 px-8 py-3 font-urbanistr text-sm hover:bg-wlite hover:text-diphblack focus-visible:outline focus-visible:outline-2 focus-visible:outline-wlite"
              >
                {value === "accepted"
                  ? french
                    ? "Tout accepter"
                    : "Accept all"
                  : french
                    ? "Tout refuser"
                    : "Reject all"}
              </button>
            ))}
          </div>
        </aside>
      )}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context)
    throw new Error("useConsent must be used within ConsentProvider");
  return context;
}
