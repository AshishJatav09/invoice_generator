"use client";

import { useRef } from "react";
import Image from "next/image";
import { Plus, RotateCcw, Save, Trash2, Upload } from "lucide-react";

import { INVOICE_TEMPLATES } from "@/components/InvoicePreview";

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          className="min-h-24 w-full rounded-2xl border border-stone-300 bg-white/90 px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-stone-300 bg-white/90 px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
        />
      )}
    </label>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-700">
        {eyebrow}
      </p>
      <h2 className="text-xl font-semibold text-stone-900">{title}</h2>
    </div>
  );
}

function TemplatePreviewCard({ item, invoice, totals, isActive, onSelect }) {
  const previewStyles = {
    classic: {
      shell: "border-[#d8c5ad] bg-[#fff8ef]",
      top: "bg-[linear-gradient(90deg,#16100c_0%,#241913_52%,#4f2c16_100%)]",
      body: "bg-white",
      accent: "bg-[#b45309]",
    },
    minimal: {
      shell: "border-[#d9d9d9] bg-[#ffffff]",
      top: "bg-[#111111]",
      body: "bg-[#fafafa]",
      accent: "bg-[#111111]",
    },
    premium: {
      shell: "border-[#e6d1b4] bg-[#fffaf3]",
      top: "bg-[linear-gradient(90deg,#6a4120_0%,#9c5c23_100%)]",
      body: "bg-[#fffdf8]",
      accent: "bg-[#b76a22]",
    },
  };

  const style = previewStyles[item.id];
  const firstItem = invoice.items?.[0];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`min-w-[220px] overflow-hidden rounded-[1.25rem] border bg-white text-left transition ${
        isActive
          ? "border-stone-950 ring-2 ring-stone-950/10"
          : "border-stone-300 hover:border-stone-400"
      }`}
    >
      <div className="p-3">
        <div className={`rounded-[0.95rem] border border-black/5 p-2 shadow-sm ${style.shell}`}>
          <div className="overflow-hidden rounded-[0.8rem] border border-stone-200 bg-white">
            <div className={`h-9 ${style.top}`} />
            <div className={`space-y-2 p-2 ${style.body}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-10 items-center justify-center overflow-hidden rounded-sm bg-white/80">
                    <Image
                      src={invoice.logo || "/images/nemnidhi-logo-final.png"}
                      alt="Template logo preview"
                      width={40}
                      height={24}
                      className="h-full w-full object-contain"
                      unoptimized
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="max-w-[76px] truncate text-[7px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                      GST Invoice
                    </p>
                    <div
                      className={`h-2 rounded-full ${style.accent}`}
                      style={{
                        width: `${Math.max(
                          34,
                          Math.min((invoice.company?.name || "").length * 3.4, 72)
                        )}px`,
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <p className="max-w-[58px] truncate text-[7px] font-semibold text-stone-500">
                    {invoice.invoiceInfo?.invoiceNumber || "INV-0001"}
                  </p>
                  <div className="ml-auto h-2 w-10 rounded-full bg-stone-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-md border border-stone-200 bg-white p-1.5">
                  <p className="text-[6px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                    To
                  </p>
                  <p className="mt-1 truncate text-[8px] font-semibold text-stone-800">
                    {invoice.client?.name || "Client Name"}
                  </p>
                </div>
                <div className="rounded-md border border-stone-200 bg-white p-1.5">
                  <p className="text-[6px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                    Date
                  </p>
                  <p className="mt-1 truncate text-[8px] font-semibold text-stone-800">
                    {invoice.invoiceInfo?.invoiceDate || "--"}
                  </p>
                </div>
              </div>
              <div className="rounded-md border border-stone-200 bg-white p-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[8px] text-stone-700">
                    {firstItem?.description || "Invoice item"}
                  </p>
                  <p className="text-[8px] font-semibold text-stone-900">
                    {totals.formattedGrandTotal}
                  </p>
                </div>
              </div>
              <div className="ml-auto rounded-md border border-stone-200 bg-white px-2 py-1.5">
                <p className="text-[6px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  Total
                </p>
                <p className="mt-1 text-[8px] font-bold text-stone-900">
                  {totals.formattedGrandTotal}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-stone-900">{item.name}</p>
            <p className="text-xs text-stone-600">Preview template</p>
          </div>
          {isActive ? (
            <span className="rounded-full bg-stone-950 px-3 py-1 text-xs font-medium text-white">
              Selected
            </span>
          ) : null}
        </div>
      </div>
    </button>
  );
}

function TemplateSlider({ invoice, template, totals, onTemplateChange }) {
  const scrollRef = useRef(null);

  const scrollCards = (direction) => {
    if (!scrollRef.current) {
      return;
    }

    scrollRef.current.scrollBy({
      left: direction * 240,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-stone-700">Choose template</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-400"
          >
            Next
          </button>
        </div>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {INVOICE_TEMPLATES.map((item) => (
          <TemplatePreviewCard
            key={item.id}
            item={item}
            invoice={invoice}
            totals={totals}
            isActive={template === item.id}
            onSelect={() => onTemplateChange(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export function InvoiceForm({
  invoice,
  template,
  totals,
  onFieldChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
  onLogoUpload,
  onTemplateChange,
  onReset,
  onSave,
}) {
  return (
    <div className="space-y-8 rounded-[2rem] border border-stone-200/80 bg-white/75 p-5 shadow-[0_24px_70px_rgba(28,25,23,0.08)] backdrop-blur md:p-7">
      <div className="flex flex-col gap-4 rounded-[1.75rem] border border-amber-200/70 bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-amber-200/80">
              Nemnidhi Invoice Studio
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[0.08em] text-amber-100">
              GST Invoice Generator
            </h1>
          </div>
          <div className="rounded-full border border-amber-200/30 bg-white/10 px-4 py-2 text-sm text-amber-100">
            Live preview + PDF export
          </div>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-amber-50/80">
          Fill in company details, client information, invoice metadata, and line
          items. Taxes, totals, and amount in words update instantly while you type.
        </p>
      </div>

      <div className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
        <SectionTitle eyebrow="Branding" title="Logo and document controls" />
        <TemplateSlider
          invoice={invoice}
          template={template}
          totals={totals}
          onTemplateChange={onTemplateChange}
        />
        <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
          <label className="flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed border-amber-400 bg-white px-4 py-4 text-sm font-medium text-stone-800 transition hover:border-amber-500 hover:bg-amber-50">
            <Upload className="h-4 w-4" />
            Upload logo
            <input
              type="file"
              accept="image/*"
              onChange={onLogoUpload}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-4 text-sm font-medium text-stone-800 transition hover:border-stone-400 hover:bg-stone-100"
          >
            <Save className="h-4 w-4" />
            Save draft
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-stone-300 bg-white px-4 py-4 text-sm font-medium text-stone-800 transition hover:border-stone-400 hover:bg-stone-100"
          >
            <RotateCcw className="h-4 w-4" />
            Reset form
          </button>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
          <SectionTitle eyebrow="Seller" title="Company details" />
          <div className="grid gap-4">
            <Field
              label="Company Name"
              value={invoice.company.name}
              onChange={(event) => onFieldChange("company", "name", event.target.value)}
              placeholder="Nemnidhi Enterprises"
            />
            <Field
              label="Address"
              type="textarea"
              value={invoice.company.address}
              onChange={(event) => onFieldChange("company", "address", event.target.value)}
              placeholder="Full company address"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Contact"
                value={invoice.company.contact}
                onChange={(event) =>
                  onFieldChange("company", "contact", event.target.value)
                }
                placeholder="+91 98765 43210"
              />
              <Field
                label="GSTIN"
                value={invoice.company.gstin}
                onChange={(event) => onFieldChange("company", "gstin", event.target.value)}
                placeholder="22AAAAA0000A1Z5"
              />
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
          <SectionTitle eyebrow="Buyer" title="Client details" />
          <div className="grid gap-4">
            <Field
              label="Client Name"
              value={invoice.client.name}
              onChange={(event) => onFieldChange("client", "name", event.target.value)}
              placeholder="Client / business name"
            />
            <Field
              label="Address"
              type="textarea"
              value={invoice.client.address}
              onChange={(event) => onFieldChange("client", "address", event.target.value)}
              placeholder="Full billing address"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                label="Contact"
                value={invoice.client.contact}
                onChange={(event) => onFieldChange("client", "contact", event.target.value)}
                placeholder="+91 99887 77665"
              />
              <Field
                label="GSTIN"
                value={invoice.client.gstin}
                onChange={(event) => onFieldChange("client", "gstin", event.target.value)}
                placeholder="29BBBBB0000B1Z8"
              />
            </div>
          </div>
        </section>
      </div>

      <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
        <SectionTitle eyebrow="Document" title="Invoice information" />
        <div className="grid gap-4 md:grid-cols-3">
          <Field
            label="Invoice Number"
            value={invoice.invoiceInfo.invoiceNumber}
            onChange={(event) =>
              onFieldChange("invoiceInfo", "invoiceNumber", event.target.value)
            }
            placeholder="INV-2026-001"
          />
          <Field
            label="Invoice Date"
            type="date"
            value={invoice.invoiceInfo.invoiceDate}
            onChange={(event) =>
              onFieldChange("invoiceInfo", "invoiceDate", event.target.value)
            }
          />
          <Field
            label="Due Date"
            type="date"
            value={invoice.invoiceInfo.dueDate}
            onChange={(event) =>
              onFieldChange("invoiceInfo", "dueDate", event.target.value)
            }
          />
        </div>
      </section>

      <section className="space-y-4 rounded-[1.5rem] border border-stone-200 bg-stone-50/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionTitle eyebrow="Billing" title="Invoice items" />
          <button
            type="button"
            onClick={onAddItem}
            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800"
          >
            <Plus className="h-4 w-4" />
            Add item
          </button>
        </div>

        <div className="space-y-4">
          {invoice.items.map((item, index) => (
            <div
              key={item.id}
              className="grid gap-3 rounded-[1.5rem] border border-stone-200 bg-white p-4 md:grid-cols-[1.8fr_0.7fr_0.9fr_auto]"
            >
              <Field
                label={`Description ${index + 1}`}
                value={item.description}
                onChange={(event) => onItemChange(item.id, "description", event.target.value)}
                placeholder="Product or service details"
              />
              <Field
                label="Qty"
                type="number"
                value={item.quantity}
                onChange={(event) => onItemChange(item.id, "quantity", event.target.value)}
                placeholder="1"
              />
              <Field
                label="Unit Amount"
                type="number"
                value={item.amount}
                onChange={(event) => onItemChange(item.id, "amount", event.target.value)}
                placeholder="2500"
              />
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  disabled={invoice.items.length === 1}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[1.5rem] border border-stone-200 bg-gradient-to-br from-amber-50 to-white p-5 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-amber-700">
            Auto calculations
          </p>
          <p className="text-sm leading-6 text-stone-600">
            GST is calculated automatically at 9% CGST and 9% SGST on the subtotal.
          </p>
        </div>
        <div className="space-y-2 rounded-[1.25rem] border border-amber-200 bg-white p-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-stone-600">Subtotal</span>
            <span className="font-semibold text-stone-900">{totals.formattedSubtotal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-stone-600">CGST (9%)</span>
            <span className="font-semibold text-stone-900">{totals.formattedCgst}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-stone-600">SGST (9%)</span>
            <span className="font-semibold text-stone-900">{totals.formattedSgst}</span>
          </div>
          <div className="flex items-center justify-between border-t border-stone-200 pt-2 text-base">
            <span className="font-semibold text-stone-900">Grand Total</span>
            <span className="font-bold text-amber-700">{totals.formattedGrandTotal}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
