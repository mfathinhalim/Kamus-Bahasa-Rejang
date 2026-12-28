
"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  BookOpen,
  PenLine,
  ChevronDown,
  Check,
} from "lucide-react";

const languages = [
  { code: "id", name: "Indonesia", flag: "🇮🇩" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
];

export default function Home() {
  const { isLoggedIn, logout } = useAuth();

  const [inputWord, setInputWord] = useState("");
  const [result, setResult] = useState("Hasil terjemahan akan muncul di sini.");
  const [selectedLang, setSelectedLang] = useState("id");

  const [isRejangMode, setIsRejangMode] = useState(false);
  const [aksaraOnly, setAksaraOnly] = useState(false);

  const [showDropdown, setShowDropdown] = useState(false);
const [showModeDropdown, setShowModeDropdown] = useState(false);
  const [aksara, setAksara] = useState("kgf");
  const [previousAksara, setPreviousAksara] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // TRANSLATION
  const handleFetch = async () => {
    if (!inputWord.trim() || isLoading) return;

    setIsLoading(true);

    try {
      let endpoint = "";

      if (aksaraOnly) {
        endpoint = `/api/word/kaganga?word=${encodeURIComponent(
          inputWord
        )}`;

        setPreviousAksara(true);
      } else {
        const mode = isRejangMode ? "rejang" : selectedLang;

        endpoint = `/api/word/translate/${mode}?word=${encodeURIComponent(
          inputWord
        )}&lang=${selectedLang}`;

        setPreviousAksara(false);
      }

      const res = await fetch(endpoint);

      if (!res.ok) {
        throw new Error("Translation failed");
      }

      const data = await res.json();

      setResult(data.result || data);
      setAksara(data.aksara || "");
    } catch (error) {
      console.error("Translation error:", error);
      setResult("Terjadi kesalahan saat menerjemahkan.");
      setAksara("");
    } finally {
      setIsLoading(false);
    }
  };

  // MODE SELECTORS
  const handleSelectLanguage = (value: string) => {
    setSelectedLang(value);
    setIsRejangMode(false);
    setAksaraOnly(false);
  };

  const handleSelectRejang = () => {
    setIsRejangMode(true);
    setAksaraOnly(false);
  };

  const handleSelectAksara = () => {
    setAksaraOnly((previous) => !previous);
  };

  // RESULT DISPLAY
  const displayedAksara =
    result === "Hasil terjemahan akan muncul di sini."
      ? "kgf"
      : aksara;

  const activeMode = aksaraOnly
    ? "aksara"
    : isRejangMode
      ? "rejang"
      : "language";

  return (
    <main className="kr-page">

      {/* ACCOUNT */}
      <div className="absolute top-6 right-6 md:right-9 z-50">
        {isLoggedIn ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              aria-label="Account menu"
              className="block"
            >
              <img
                src="https://i.pinimg.com/736x/d9/06/d6/d906d6191391b009da3583c925577a65.jpg"
                alt="Profile"
                className="kr-avatar"
              />
            </button>

            {showDropdown && (
              <div className="kr-dropdown">
                <a href="/list">
                  Word List
                </a>

                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setShowDropdown(false);
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <a href="/user/login" className="kr-login">
            Login
          </a>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="kr-wrapper">

        {/* LOGO */}
        <div className="flex justify-center mb-5">
          <img
            src="/a.png"
            alt="Kamus Rejang Logo"
            className="kr-logo"
          />
        </div>

        {/* HEADER */}
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-[#303841] tracking-tight">
            Kamus Bahasa Rejang
          </h1>
        </header>

        {/* MODE SELECTOR */}
<section className="mb-8 flex justify-center">
  <div className="relative w-full max-w-sm">

    {/* TRIGGER */}
    <button
      type="button"
      onClick={() => setShowModeDropdown((prev) => !prev)}
      aria-expanded={showModeDropdown}
      aria-haspopup="menu"
      className="kr-mode-trigger"
    >
      <span className="flex items-center gap-3">

        <span className="kr-mode-icon">
          {activeMode === "language" ? (
            <span className="text-2xl">
              {languages.find((lang) => lang.code === selectedLang)?.flag}
            </span>
          ) : activeMode === "rejang" ? (
            <BookOpen size={22} />
          ) : (
            <PenLine size={22} />
          )}
        </span>

        <span className="text-left">
          <span className="block text-xs opacity-60">
            Mode Terjemahan
          </span>

          <span className="block font-semibold">
            {activeMode === "language"
              ? languages.find((lang) => lang.code === selectedLang)?.name
              : activeMode === "rejang"
                ? "Bahasa Rejang"
                : "Aksara Only"}
          </span>
        </span>

      </span>

      <ChevronDown
        size={20}
        className={`transition-transform duration-200 ${
          showModeDropdown ? "rotate-180" : ""
        }`}
      />
    </button>

    {/* DROPDOWN */}
    {showModeDropdown && (
      <>
        <button
          type="button"
          aria-label="Tutup pilihan mode"
          className="fixed inset-0 z-40 cursor-default"
          onClick={() => setShowModeDropdown(false)}
        />

        <div className="kr-mode-dropdown">
          <p className="kr-dropdown-label">
            PILIH BAHASA
          </p>

          {/* LANGUAGE OPTIONS */}
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                handleSelectLanguage(lang.code);
                setShowModeDropdown(false);
              }}
              className="kr-dropdown-option"
            >
              <span className="text-xl">
                {lang.flag}
              </span>

              <span>{lang.name}</span>

              {selectedLang === lang.code &&
                activeMode === "language" && (
                  <Check
                    size={18}
                    className="kr-check"
                  />
                )}
            </button>
          ))}

          <div className="kr-dropdown-divider" />

          <p className="kr-dropdown-label">
            MODE KHUSUS
          </p>

          {/* REJANG */}
          <button
            type="button"
            onClick={() => {
              handleSelectRejang();
              setShowModeDropdown(false);
            }}
            className="kr-dropdown-option"
          >
            <BookOpen size={20} />

            <span>Bahasa Rejang</span>

            {activeMode === "rejang" && (
              <Check size={18} className="kr-check" />
            )}
          </button>

          {/* AKSARA ONLY */}
          <button
            type="button"
            onClick={() => {
              setAksaraOnly(true);
              setIsRejangMode(false);
              setShowModeDropdown(false);
            }}
            className="kr-dropdown-option"
          >
            <PenLine size={20} />

            <span>Aksara Only</span>

            {activeMode === "aksara" && (
              <Check size={18} className="kr-check" />
            )}
          </button>
        </div>
      </>
    )}

  </div>
</section>

        {/* TRANSLATION AREA */}
        <section className="kr-translation-grid">

          {/* INPUT */}
          <div className="text-left">
            <label
              htmlFor="translation-input"
              className="block text-sm font-semibold text-[#303841] mb-3"
            >
              Kata atau kalimat
            </label>

            <textarea
              id="translation-input"
              value={inputWord}
              onChange={(e) => setInputWord(e.target.value)}
              placeholder="Tulis kata atau kalimat di sini..."
              className="kr-input"
            />

          </div>

          {/* RESULT */}
          <div className="text-left">
            <label className="block text-sm font-semibold text-[#303841] mb-3">
              Hasil terjemahan
            </label>

            <div
              className="kr-result"
              aria-live="polite"
            >
              {!aksaraOnly && !previousAksara && (
                <span className="whitespace-pre-wrap">
                  {result}
                </span>
              )}

              {displayedAksara && (
                <div className="rejang">
                  {displayedAksara}
                </div>
              )}
            </div>
          </div>

        </section>

        {/* TRANSLATE BUTTON */}
        <button
          type="button"
          onClick={handleFetch}
          disabled={isLoading || !inputWord.trim()}
          className="kr-primary-button kr-translate-button w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Menerjemahkan...
            </span>
          ) : (
            "Terjemahkan"
          )}
        </button>

        {/* FOOTER */}
        <footer className="mt-16 text-center">
          <p className="text-xs text-[#68747F]">
            Kamus Bahasa Rejang
            <span className="mx-2">•</span>
            Anugerah Kebudayaan Indonesia 2026
          </p>
        </footer>

      </div>
    </main>
  );
}
