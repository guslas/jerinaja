"use client";

import { useState, FormEvent } from "react";
import { MessageCircle, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { SERVICES, WHATSAPP_NUMBER } from "@/data/services";

interface BriefFormProps {
  selectedService: string;
  onServiceChange: (val: string) => void;
}

export default function BriefForm({
  selectedService,
  onServiceChange,
}: BriefFormProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const formattedMessage = [
    `Halo JerinAja, saya ingin konsultasi:`,
    `• Nama: ${name || "-"}`,
    `• No. WA: ${whatsapp || "-"}`,
    `• Layanan: ${selectedService || "-"}`,
    `• Deadline: ${deadline || "-"}`,
    `• Catatan: ${notes || "-"}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || !selectedService || !deadline) {
      setStatus("error");
      setFeedback("Mohon lengkapi nama, nomor WhatsApp, layanan, dan deadline.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          whatsapp,
          service: selectedService,
          deadline,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Gagal memproses brief.");
        return;
      }
      setStatus("success");
      setFeedback("Brief siap! Klik tombol WhatsApp di bawah untuk langsung terhubung.");
    } catch {
      setStatus("error");
      setFeedback("Terjadi gangguan jaringan. Anda tetap bisa langsung klik WhatsApp.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FAF8F3] border-2 border-[#1F1A17] rounded-3xl p-6 md:p-8 retro-shadow space-y-4"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Nama Lengkap
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Jennaira Maryam Zanera Arsla"
            className="w-full rounded-xl border-2 border-[#1F1A17] bg-white px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FDBA4B]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Kontak WhatsApp
          </label>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="0895428839913"
            className="w-full rounded-xl border-2 border-[#1F1A17] bg-white px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FDBA4B]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Jenis Layanan
          </label>
          <select
            value={selectedService}
            onChange={(e) => onServiceChange(e.target.value)}
            className="w-full rounded-xl border-2 border-[#1F1A17] bg-white px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FDBA4B]"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
            Target Deadline
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full rounded-xl border-2 border-[#1F1A17] bg-white px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FDBA4B]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
          Catatan Singkat
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ceritakan singkat topik, jumlah halaman/data, atau fitur yang diinginkan..."
          className="w-full rounded-xl border-2 border-[#1F1A17] bg-white px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FDBA4B]"
        />
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#0F5C3E] bg-[#0F5C3E]/10 px-4 py-2.5 text-sm font-semibold text-[#0F5C3E]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {feedback}
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl border-2 border-[#FF7A2F] bg-[#FF7A2F]/15 px-4 py-2.5 text-sm font-semibold text-[#1F1A17]">
          <AlertCircle className="w-4 h-4 shrink-0 text-[#FF7A2F]" />
          {feedback}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1F1A17] bg-[#1F1A17] px-6 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          {status === "submitting" ? "Memvalidasi..." : "Simpan & Cek Brief"}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1F1A17] bg-[#0F5C3E] px-6 py-3 text-sm font-bold text-[#FDBA4B] retro-shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <MessageCircle className="w-4 h-4" />
          Kirim via WhatsApp
        </a>
      </div>
    </form>
  );
}
