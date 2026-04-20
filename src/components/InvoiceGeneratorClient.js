"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { Download, Share2 } from "lucide-react";

import { InvoiceForm } from "@/components/InvoiceForm";
import { InvoicePreview } from "@/components/InvoicePreview";
import { calculateTotals, formatCurrency } from "@/utils/calculateTotals";

const STORAGE_KEY = "nemnidhi-invoice-generator";
const DEFAULT_LOGO = "/images/nemnidhi-logo-final.png";

function createItem() {
  return {
    id:
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `item-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    description: "",
    quantity: 1,
    amount: 0,
  };
}

function getDefaultInvoice() {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(today.getDate() + 7);
  const formatDate = (value) => value.toISOString().slice(0, 10);

  return {
    logo: DEFAULT_LOGO,
    company: {
      name: "Nemnidhi Enterprises",
      address: "25 Business Avenue, Indore, Madhya Pradesh 452001",
      contact: "+91 98765 43210 | accounts@nemnidhi.com",
      gstin: "23ABCDE1234F1Z5",
    },
    client: {
      name: "Client Name",
      address: "101 Client Street, Mumbai, Maharashtra 400001",
      contact: "+91 99887 77665 | client@example.com",
      gstin: "27AAFFC1234M1Z2",
    },
    invoiceInfo: {
      invoiceNumber: "INV-2026-001",
      invoiceDate: formatDate(today),
      dueDate: formatDate(dueDate),
    },
    template: "classic",
    items: [
      {
        id: createItem().id,
        description: "Consulting services",
        quantity: 1,
        amount: 15000,
      },
    ],
  };
}

async function createPdfBlob(element) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf/dist/jspdf.es.min.js"),
  ]);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    logging: false,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);

  return pdf.output("blob");
}

function saveInvoiceDraft(invoice) {
  const serialized = JSON.stringify(invoice);

  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true, degraded: false };
  } catch (error) {
    const fallbackInvoice = {
      ...invoice,
      logo:
        typeof invoice.logo === "string" && invoice.logo.startsWith("data:")
          ? DEFAULT_LOGO
          : invoice.logo,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackInvoice));
      return { ok: true, degraded: true, error };
    } catch (fallbackError) {
      return { ok: false, degraded: false, error: fallbackError };
    }
  }
}

export function InvoiceGeneratorClient() {
  const [invoice, setInvoice] = useState(getDefaultInvoice);
  const [message, setMessage] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef(null);
  const deferredInvoice = useDeferredValue(invoice);

  useEffect(() => {
    const savedInvoice = window.localStorage.getItem(STORAGE_KEY);

    if (!savedInvoice) {
      return;
    }

    try {
      const defaults = getDefaultInvoice();
      const parsedInvoice = JSON.parse(savedInvoice);

      setInvoice({
        ...defaults,
        ...parsedInvoice,
        company: { ...defaults.company, ...parsedInvoice.company },
        client: { ...defaults.client, ...parsedInvoice.client },
        invoiceInfo: { ...defaults.invoiceInfo, ...parsedInvoice.invoiceInfo },
        items:
          parsedInvoice.items?.length > 0
            ? parsedInvoice.items.map((item) => ({ ...createItem(), ...item }))
            : [createItem()],
      });
      setMessage("Saved draft restored from local storage.");
    } catch {
      setMessage("Unable to restore saved draft, using a fresh invoice.");
    }
  }, []);

  useEffect(() => {
    const result = saveInvoiceDraft(invoice);

    if (!result.ok) {
      console.error("Local storage save failed:", result.error);
    }
  }, [invoice]);

  const totals = useMemo(() => {
    const calculated = calculateTotals(deferredInvoice.items);

    return {
      ...calculated,
      formatCurrency,
      formattedSubtotal: formatCurrency(calculated.subtotal),
      formattedCgst: formatCurrency(calculated.cgst),
      formattedSgst: formatCurrency(calculated.sgst),
      formattedGrandTotal: formatCurrency(calculated.grandTotal),
    };
  }, [deferredInvoice]);

  const setStatus = (text) => {
    setMessage(text);
    window.clearTimeout(setStatus.timeoutId);
    setStatus.timeoutId = window.setTimeout(() => setMessage(""), 3200);
  };

  const handleFieldChange = (section, field, value) => {
    setInvoice((currentInvoice) => ({
      ...currentInvoice,
      [section]: {
        ...currentInvoice[section],
        [field]: value,
      },
    }));
  };

  const handleTemplateChange = (template) => {
    setInvoice((currentInvoice) => ({
      ...currentInvoice,
      template,
    }));
  };

  const handleItemChange = (itemId, field, value) => {
    setInvoice((currentInvoice) => ({
      ...currentInvoice,
      items: currentInvoice.items.map((item) =>
        item.id === itemId
          ? {
              ...item,
              [field]:
                field === "description" ? value : value === "" ? "" : Number(value),
            }
          : item
      ),
    }));
  };

  const handleAddItem = () => {
    setInvoice((currentInvoice) => ({
      ...currentInvoice,
      items: [...currentInvoice.items, createItem()],
    }));
  };

  const handleRemoveItem = (itemId) => {
    setInvoice((currentInvoice) => ({
      ...currentInvoice,
      items:
        currentInvoice.items.length === 1
          ? currentInvoice.items
          : currentInvoice.items.filter((item) => item.id !== itemId),
    }));
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setInvoice((currentInvoice) => ({
        ...currentInvoice,
        logo: typeof reader.result === "string" ? reader.result : currentInvoice.logo,
      }));
      setStatus("Logo uploaded and saved to your draft.");
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const result = saveInvoiceDraft(invoice);

    if (result.ok && result.degraded) {
      setStatus("Draft saved locally, but the uploaded logo was too large to store.");
      return;
    }

    if (result.ok) {
      setStatus("Invoice draft saved locally.");
      return;
    }

    console.error("Manual draft save failed:", result.error);
    setStatus("Draft could not be saved because browser storage is full.");
  };

  const handleReset = () => {
    const defaultInvoice = getDefaultInvoice();
    setInvoice(defaultInvoice);
    saveInvoiceDraft(defaultInvoice);
    setStatus("Invoice form reset to default values.");
  };

  const handleDownloadPdf = async () => {
    if (!previewRef.current) {
      return;
    }

    try {
      setIsExporting(true);
      const blob = await createPdfBlob(previewRef.current);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${invoice.invoiceInfo.invoiceNumber || "invoice"}.pdf`;
      anchor.style.display = "none";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setStatus("PDF downloaded successfully.");
    } catch (error) {
      console.error("PDF export failed:", error);
      setStatus(
        `PDF export failed${error?.message ? `: ${error.message}` : ". Please try again."}`
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareInvoice = async () => {
    if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
      setStatus("Web Share API is not supported on this device/browser.");
      return;
    }

    if (!previewRef.current) {
      return;
    }

    try {
      setIsExporting(true);
      const blob = await createPdfBlob(previewRef.current);
      const fileName = `${invoice.invoiceInfo.invoiceNumber || "invoice"}.pdf`;
      const file = new File([blob], fileName, { type: "application/pdf" });
      const shareText = `Sharing GST invoice for ${invoice.client.name || "client"} with total ${totals.formattedGrandTotal}.`;

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Invoice ${invoice.invoiceInfo.invoiceNumber || ""}`.trim(),
          text: shareText,
          files: [file],
        });
        setStatus("Invoice shared successfully.");
        return;
      }

      await navigator.share({
        title: `Invoice ${invoice.invoiceInfo.invoiceNumber || ""}`.trim(),
        text: `${shareText} File sharing is not supported here, so only the share sheet text was opened.`,
      });
      setStatus("Share sheet opened.");
    } catch (error) {
      if (error?.name !== "AbortError") {
        setStatus("Sharing failed or is not supported on this device.");
      }
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.16),transparent_22%),linear-gradient(180deg,#fff8ef_0%,#f6efe5_52%,#f4ebdf_100%)]">
      <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-8 md:py-10">
        <div className="mb-8 flex flex-col gap-4 rounded-[2rem] border border-stone-200/80 bg-white/65 p-6 shadow-[0_24px_70px_rgba(28,25,23,0.08)] backdrop-blur lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber-700">
              Standalone Nemnidhi app
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[0.04em] text-stone-950 md:text-5xl">
              Create GST invoices with live preview, PDF export, and quick sharing.
            </h1>
            <p className="mt-4 text-base leading-7 text-stone-600">
              Built with Next.js, React, and Tailwind CSS for a clean workflow on
              desktop and mobile.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {isExporting ? "Preparing PDF..." : "Download PDF"}
            </button>
            <button
              type="button"
              onClick={handleShareInvoice}
              disabled={isExporting}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-medium text-stone-900 transition hover:border-stone-400 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Share2 className="h-4 w-4" />
              Share Invoice
            </button>
          </div>
        </div>

        {message ? (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {message}
          </div>
        ) : null}

        <div className="grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <InvoiceForm
            invoice={invoice}
            template={invoice.template}
            totals={totals}
            onFieldChange={handleFieldChange}
            onItemChange={handleItemChange}
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
            onLogoUpload={handleLogoUpload}
            onTemplateChange={handleTemplateChange}
            onReset={handleReset}
            onSave={handleSave}
          />
          <div className="xl:sticky xl:top-6 xl:self-start">
            <InvoicePreview
              invoice={deferredInvoice}
              totals={totals}
              previewRef={previewRef}
              template={invoice.template}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
