
"use client";

import { useEffect, useState, useRef, type FormEvent } from "react";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";

export default function DataListPage() {
  const { token, user } = useAuth();

  const [Datas, setDatas] = useState<Data[]>([]);
  const [page, setPage] = useState<number>(1);
  const limit = 5;

  const [loading, setLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [editData, setEditData] = useState<Data | null>(null);
  const [newIndonesia, setNewIndonesia] = useState("");
  const [newRejang, setNewRejang] = useState("");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const observer = useRef<IntersectionObserver | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const requestedPages = useRef(new Set<number>());

  // Fetch dictionary data
  const fetchDatas = async (newPage: number) => {
    if (requestedPages.current.has(newPage)) return;

    requestedPages.current.add(newPage);

    try {
      setLoading(true);

      const response = await axios.get(
        `/api/word/list?page=${newPage}&limit=${limit}`
      );

      const newDatas: Data[] = response.data.posts || [];

      setDatas((prev) => [...prev, ...newDatas]);
      setHasMore(newDatas.length === limit);
    } catch (error) {
      console.error("Failed to fetch Data list:", error);
      requestedPages.current.delete(newPage);
      setErrorMessage("Gagal memuat daftar kosakata.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatas(page);
  }, [page]);

  // Infinite scroll
  useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "100px" }
    );

    if (bottomRef.current) {
      observer.current.observe(bottomRef.current);
    }

    return () => observer.current?.disconnect();
  }, [hasMore, loading]);

  // Add word
  const handleAddData = async (e: FormEvent) => {
    e.preventDefault();

    if (!token || !newIndonesia.trim() || !newRejang.trim()) return;

    setIsAdding(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/word/add", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: new URLSearchParams({
          Indonesia: newIndonesia.trim(),
          Rejang: newRejang.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan kosakata.");
      }

      const newData = await response.json();

      setDatas((prev) => [newData, ...prev]);
      setNewIndonesia("");
      setNewRejang("");
      setSuccessMessage("Kosakata berhasil ditambahkan.");
    } catch (error) {
      console.error("Failed to add Data:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat menambahkan kosakata."
      );
    } finally {
      setIsAdding(false);
    }
  };

  // Edit word
  const handleEditData = async () => {
    if (!editData || !token) return;

    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(`/api/word/edit/${editData._id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: new URLSearchParams({
          Indonesia: editData.Indonesia,
          Rejang: editData.Rejang,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal memperbarui kosakata.");
      }

      const updated = await response.json();

      setDatas((prev) =>
        prev.map((d) => (d._id === updated._id ? updated : d))
      );

      setEditData(null);
      setSuccessMessage("Kosakata berhasil diperbarui.");
    } catch (error) {
      console.error("Failed to edit Data:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memperbarui kosakata."
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] px-5 py-10 sm:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Daftar Kata
          </h1>
        </header>

        {/* Add Word */}
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#303030]">
              Tambahkan Kosakata
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Bantu memperkaya koleksi kosakata Bahasa Rejang.
            </p>
          </div>

          <form
            onSubmit={handleAddData}
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            <input
              type="text"
              placeholder="Bahasa Indonesia"
              value={newIndonesia}
              onChange={(e) => setNewIndonesia(e.target.value)}
              className="w-full px-4 py-3 text-base rounded-md border border-[#E8E8E8] bg-white text-[#303030] placeholder:text-[#AAAAAA] outline-none focus:border-[#D94F50] transition-colors"
              required
            />

            <input
              type="text"
              placeholder="Bahasa Rejang"
              value={newRejang}
              onChange={(e) => setNewRejang(e.target.value)}
              className="w-full px-4 py-3 text-base rounded-md border border-[#E8E8E8] bg-white text-[#303030] placeholder:text-[#AAAAAA] outline-none focus:border-[#D94F50] transition-colors"
              required
            />

            {user ? (
              <button
                type="submit"
                disabled={isAdding}
                className="w-full py-3 px-5 rounded-md bg-[#D94F50] hover:bg-[#C74445] text-white font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isAdding ? "Menambahkan..." : "+ Add Word"}
              </button>
            ) : (
              <a
                href="/user/login"
                className="w-full py-3 px-5 rounded-md bg-[#D94F50] hover:bg-[#C74445] text-white font-semibold text-center transition-colors"
              >
                Login untuk Menambahkan
              </a>
            )}
          </form>
        </section>

        {/* Notifications */}
        {errorMessage && (
          <div className="mb-5 px-4 py-3 rounded-md bg-[#FCE8E6] border border-[#F8D7D5]">
            <p className="text-sm text-[#C74445] font-medium">
              {errorMessage}
            </p>
          </div>
        )}

        {successMessage && (
          <div className="mb-5 px-4 py-3 rounded-md bg-[#FCE8E6] border border-[#F8D7D5]">
            <p className="text-sm text-[#C74445] font-medium">
              {successMessage}
            </p>
          </div>
        )}

        {/* Dictionary List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#303030]">
                Daftar Kosakata
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                {Datas.length} kosakata dimuat
              </p>
            </div>
          </div>

          {/* Column Header */}
          <div className="hidden sm:grid grid-cols-2 gap-6 px-5 py-3 border-b border-[#E8E8E8] text-xs font-bold uppercase tracking-wider text-[#777777]">
            <span>Indonesia</span>
            <span>Rejang</span>
          </div>

          {/* Word Cards */}
          <div className="space-y-3">
            {Datas.map((data) => (
              <div
                key={data._id}
                onClick={() => {
                  if (user) {
                    setEditData({ ...data });
                  }
                }}
                className={`grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6 px-5 py-4 rounded-md border border-[#E8E8E8] bg-white transition-colors ${
                  user
                    ? "cursor-pointer hover:border-[#D94F50] hover:bg-[#FCE8E6]/30"
                    : ""
                }`}
              >
                <div>
                  <span className="block text-xs text-[#AAAAAA] mb-1 sm:hidden">
                    Indonesia
                  </span>
                  <p className="text-base text-[#303030]">
                    {data.Indonesia}
                  </p>
                </div>

                <div>
                  <span className="block text-xs text-[#AAAAAA] mb-1 sm:hidden">
                    Rejang
                  </span>
                  <p className="text-xl font-semibold">
                    {data.Rejang}
                  </p>
                </div>
              </div>
            ))}

            {!loading && Datas.length === 0 && (
              <div className="py-12 text-center border border-[#E8E8E8] rounded-md">
                <p className="text-[#777777] text-sm">
                  Belum ada kosakata yang tersedia.
                </p>
              </div>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <p className="text-center mt-7 text-sm text-[#777777]">
              Memuat kosakata...
            </p>
          )}

          {/* End of list */}
          {!hasMore && Datas.length > 0 && (
            <p className="text-center mt-7 text-sm text-[#AAAAAA]">
              Semua kosakata telah ditampilkan.
            </p>
          )}

          {/* Infinite Scroll Trigger */}
          {hasMore && <div ref={bottomRef} className="h-10 w-full" />}
        </section>
      </div>

      {/* Edit Modal */}
      {user && editData && (
        <div
          className="fixed inset-0 z-50 bg-black/30 flex justify-center items-center px-5 py-8"
          onClick={() => {
            if (!isSaving) setEditData(null);
          }}
        >
          <div
            className="bg-white border border-[#E8E8E8] rounded-lg w-full max-w-md p-6 sm:p-8 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#D94F50]">
                Edit Kosakata
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Perbarui terjemahan kosakata.
              </p>
            </div>

            {/* Indonesia */}
            <div className="mb-5">
              <label className="block text-sm font-semibold text-[#303030] mb-2">
                Bahasa Indonesia
              </label>

              <input
                type="text"
                value={editData.Indonesia}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    Indonesia: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-md border border-[#E8E8E8] bg-white text-[#303030] outline-none focus:border-[#D94F50] transition-colors"
              />
            </div>

            {/* Rejang */}
            <div className="mb-7">
              <label className="block text-sm font-semibold text-[#303030] mb-2">
                Bahasa Rejang
              </label>

              <input
                type="text"
                value={editData.Rejang}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    Rejang: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-md border border-[#E8E8E8] bg-white text-[#303030] outline-none focus:border-[#D94F50] transition-colors"
              />
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setEditData(null)}
                className="px-5 py-3 rounded-md border border-[#E8E8E8] text-[#303030] font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={handleEditData}
                className="px-5 py-3 rounded-md bg-[#D94F50] hover:bg-[#C74445] text-white font-semibold transition-colors disabled:opacity-60"
              >
                {isSaving ? "Menyimpan..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
