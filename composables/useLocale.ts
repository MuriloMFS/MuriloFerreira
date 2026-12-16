export type Locale = "pt-br" | "en-us";

export interface LocalizedText {
  "pt-br": string;
  "en-us": string;
}

export function useLocale() {
  const locale = useState<Locale>("portfolio-locale", () => "pt-br");

  const setLocale = (next: Locale) => {
    locale.value = next;
    if (process.client) {
      try {
        window.localStorage.setItem("portfolio-locale", next);
        document.documentElement.lang = next === "pt-br" ? "pt-BR" : "en-US";
      } catch {
        // ignore storage restrictions
      }
    }
  };

  const toggleLocale = () => {
    setLocale(locale.value === "pt-br" ? "en-us" : "pt-br");
  };

  const pick = (text: LocalizedText): string => text[locale.value];

  return {
    locale,
    setLocale,
    toggleLocale,
    pick,
  };
}
