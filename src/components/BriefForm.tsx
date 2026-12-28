"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";

type BriefFormProps = {
  selectedService?: string;
  onServiceChange?: (value: string) => void;
};

export default function BriefForm({
  selectedService = "",
  onServiceChange,
}: BriefFormProps) {
  const [name, setName] = useState("");
  const [service, setService] = useState(selectedService);
  const [deadline, setDeadline] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleServiceChange = (val: string) => {
    setService(val);
    onServiceChange?.(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "6281234567890"; // Ganti dengan nomor WhatsApp JerinAja
    const message = [
      "Halo JerinAja! Saya ingin konsultasi:",
      `• Nama: ${name || "-"}`,
      `• Layanan: ${service || "-"}`,
      `• Deadline: ${deadline || "-"}`,
      `• Detail: ${details || "-"}`,
    ].join("\n");

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-[#0a1317]">
      <div>
        <label className="block text-xs font-extrabold uppercase mb-1">
          Nama Lengkap
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Contoh: Raka Pratama"
          className="w-full rounded-xl border-2 border-[#0a1317] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ffb951]"
        />
      </div>

      <div>
        <label className="block text-xs font-extrabold uppercase mb-1">
          Layanan yang Dibutuhkan
        </label>
        <input
          type="text"
          required
          value={service}
          onChange={(e) => handleServiceChange(e.target.value)}
          placeholder="Contoh: Olah Data SPSS / Skripsi / Website"
          className="w-full rounded-xl border-2 border-[#0a1317] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ffb951]"
        />
      </div>

      <div>
        <label className="block text-xs font-extrabold uppercase mb-1">
          Estimasi Deadline
        </label>
        <input
          type="text"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          placeholder="Contoh: 5 hari lagi / Akhir bulan"
          className="w-full rounded-xl border-2 border-[#0a1317] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ffb951]"
        />
      </div>

      <div>
        <label className="block text-xs font-extrabold uppercase mb-1">
          Ringkasan Kebutuhan
        </label>
        <textarea
          rows={3}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Ceritakan singkat topik, jumlah bab/data, atau fitur yang diinginkan..."
          className="w-full rounded-xl border-2 border-[#0a1317] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ffb951]"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0a1317] bg-[#02614a] px-5 py-3 text-sm font-extrabold text-[#ffb951] hover:bg-[#fe8e49] hover:text-[#0a1317] transition retro-shadow-sm"
      >
        <Send className="w-4 h-4" />
        Kirim Brief ke WhatsApp
      </button>
    </form>
  );
}
