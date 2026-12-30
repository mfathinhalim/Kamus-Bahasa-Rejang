"use client";

import { useState } from "react";
import {
  ShieldCheck,
  ChevronDown,
  BookOpen,
  LockKeyhole,
  Database,
  Smartphone,
  Users,
  Mail,
  ExternalLink,
} from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "Pendahuluan",
    icon: BookOpen,
    content: (
      <>
        <p>
          Selamat datang di Kamus Bahasa Rejang. Kami menghargai privasi
          setiap pengguna dan berkomitmen untuk menjaga informasi yang
          digunakan selama penggunaan aplikasi.
        </p>
        <p>
          Kebijakan Privasi ini menjelaskan bagaimana informasi
          dikumpulkan, digunakan, disimpan, dan dilindungi ketika
          Anda menggunakan layanan Kamus Bahasa Rejang.
        </p>
      </>
    ),
  },
  {
    id: "information",
    title: "Informasi yang Dikumpulkan",
    icon: Database,
    content: (
      <>
        <p>
          Aplikasi Kamus Bahasa Rejang dirancang untuk membantu
          pengguna mencari, menerjemahkan, dan mempelajari kosakata
          Bahasa Rejang.
        </p>
        <p>
          Informasi teknis tertentu mungkin diproses untuk mendukung
          operasional aplikasi, meningkatkan stabilitas, serta
          memperbaiki pengalaman pengguna.
        </p>
        <p>
          Kami tidak meminta informasi pribadi seperti alamat rumah
          atau nomor telepon untuk menggunakan fitur utama kamus.
        </p>
      </>
    ),
  },
  {
    id: "storage",
    title: "Penyimpanan Data",
    icon: LockKeyhole,
    content: (
      <p>
        Informasi tertentu seperti preferensi aplikasi atau data
        penggunaan fitur dapat disimpan pada perangkat atau server,
        bergantung pada fitur yang digunakan. Penyimpanan tersebut
        bertujuan untuk mendukung fungsi aplikasi.
      </p>
    ),
  },
  {
    id: "permissions",
    title: "Izin Perangkat",
    icon: Smartphone,
    content: (
      <p>
        Aplikasi hanya meminta izin perangkat apabila diperlukan
        untuk menjalankan fitur tertentu. Pengguna dapat mengatur
        atau mencabut izin tersebut melalui pengaturan perangkat.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Layanan Pihak Ketiga",
    icon: ExternalLink,
    content: (
      <>
        <p>
          Aplikasi dapat menggunakan layanan pihak ketiga untuk
          mendukung operasional, analisis, atau penyediaan iklan.
        </p>
        <p>
          Layanan pihak ketiga tersebut dapat memproses informasi
          tertentu sesuai dengan kebijakan privasi masing-masing.
        </p>
      </>
    ),
  },
  {
    id: "advertising",
    title: "Iklan",
    icon: Users,
    content: (
      <p>
        Apabila iklan ditampilkan di dalam aplikasi, penyedia iklan
        pihak ketiga dapat menggunakan informasi tertentu untuk
        menyediakan, mengukur, dan meningkatkan relevansi iklan.
        Penggunaan informasi tersebut mengikuti kebijakan privasi
        penyedia layanan terkait.
      </p>
    ),
  },
  {
    id: "security",
    title: "Keamanan Informasi",
    icon: ShieldCheck,
    content: (
      <p>
        Kami berupaya menjaga keamanan informasi yang diproses
        melalui aplikasi. Meskipun demikian, tidak ada metode
        penyimpanan maupun transmisi elektronik yang dapat dijamin
        sepenuhnya aman.
      </p>
    ),
  },
  {
    id: "children",
    title: "Privasi Anak",
    icon: Users,
    content: (
      <p>
        Kami tidak dengan sengaja meminta informasi pribadi dari
        anak-anak. Apabila Anda mengetahui adanya informasi pribadi
        yang terkumpul tanpa sengaja, silakan hubungi kami melalui
        kontak yang tersedia.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Perubahan Kebijakan",
    icon: BookOpen,
    content: (
      <p>
        Kebijakan Privasi ini dapat diperbarui sewaktu-waktu.
        Perubahan akan ditampilkan pada halaman ini beserta
        tanggal pembaruan terakhir.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  const [expanded, setExpanded] = useState<string[]>([
    "introduction",
  ]);

  const toggleSection = (id: string) => {
    setExpanded((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <main className="kr-page min-h-screen px-5 py-12 md:py-16">

      <div className="kr-wrapper max-w-3xl mx-auto">

        {/* LOGO */}
        <div className="flex justify-center mb-5">
          <a href="/">
            <img
              src="/a.png"
              alt="Kamus Bahasa Rejang"
              className="kr-logo"
            />
          </a>
        </div>

        {/* HEADER */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF1EC] px-4 py-2 text-sm font-medium text-[#52745E] mb-5">
            <ShieldCheck size={16} />
            Privacy & Security
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#303841] tracking-tight">
            Kebijakan Privasi
          </h1>

          <p className="mt-3 text-sm md:text-base text-[#68747F]">
            Kamus Bahasa Rejang
          </p>

          <p className="mt-4 text-xs text-[#929BA3]">
            Terakhir diperbarui: 30 Desember 2026
          </p>
        </header>

        {/* INTRO CARD */}
        <section className="rounded-2xl bg-white border border-[#E9ECEF] p-6 md:p-8 mb-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#EAF1EC] flex items-center justify-center text-[#52745E]">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2 className="font-semibold text-[#303841] mb-2">
                Privasi Anda Penting
              </h2>

              <p className="text-sm leading-7 text-[#68747F]">
                Kamus Bahasa Rejang hadir untuk membantu melestarikan
                dan memperkenalkan Bahasa Rejang. Kami berupaya
                menjaga transparansi mengenai penggunaan informasi
                dalam aplikasi.
              </p>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <div className="space-y-3">

          {sections.map((section, index) => {
            const Icon = section.icon;
            const isOpen = expanded.includes(section.id);

            return (
              <section
                key={section.id}
                className="rounded-2xl border border-[#E9ECEF] bg-white overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-[#FAFBFA] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-[#F1F4F2] flex items-center justify-center text-[#52745E]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <span className="text-xs text-[#929BA3]">
                        BAGIAN {String(index + 1).padStart(2, "0")}
                      </span>

                      <h2 className="font-semibold text-[#303841]">
                        {section.title}
                      </h2>
                    </div>
                  </div>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#929BA3] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pl-[4.75rem]">
                    <div className="space-y-3 text-sm leading-7 text-[#68747F]">
                      {section.content}
                    </div>
                  </div>
                )}
              </section>
            );
          })}

        </div>

        {/* CONTACT */}
        <section className="mt-8 rounded-2xl bg-[#303841] p-6 md:p-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <Mail size={20} />
            </div>

            <h2 className="font-semibold text-lg">
              Hubungi Kami
            </h2>
          </div>

          <p className="text-sm leading-7 text-white/70 mb-5">
            Memiliki pertanyaan atau masukan mengenai privasi
            dan penggunaan informasi? Silakan hubungi developer
            melalui email berikut.
          </p>

          <a
            href="mailto:halimfathin7@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#303841] hover:bg-[#EAF1EC] transition-colors"
          >
            <Mail size={16} />
            Email Developer
          </a>
        </section>

        {/* FOOTER */}
        <footer className="mt-14 text-center">
          <a
            href="/"
            className="text-sm font-medium text-[#52745E] hover:underline"
          >
            ← Kembali ke Kamus Bahasa Rejang
          </a>

          <p className="mt-6 text-xs text-[#929BA3]">
            Kamus Bahasa Rejang
            <span className="mx-2">•</span>
            Anugerah Kebudayaan Indonesia 2026
          </p>
        </footer>

      </div>
    </main>
  );
}