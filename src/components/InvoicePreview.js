"use client";

import Image from "next/image";

export const INVOICE_TEMPLATES = [
  { id: "classic", name: "Classic GST" },
  { id: "minimal", name: "Minimal Ledger" },
  { id: "premium", name: "Premium Frame" },
];

function LineItemsTable({ totals, headClassName, rowOddClassName, rowEvenClassName }) {
  return (
    <div className="overflow-hidden border border-[#e7ddd0]">
      <table className="min-w-full border-collapse text-left text-[13px]">
        <thead className={headClassName}>
          <tr>
            <th className="px-4 py-3 font-medium">Description</th>
            <th className="px-4 py-3 font-medium">QTY</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {totals.items.map((item, index) => (
            <tr
              key={item.id}
              className={index % 2 === 0 ? rowEvenClassName : rowOddClassName}
            >
              <td className="px-4 py-3 text-[#4e433a]">
                {item.description || `Invoice Item ${index + 1}`}
              </td>
              <td className="px-4 py-3 text-[#4e433a]">{item.quantity || 0}</td>
              <td className="px-4 py-3 text-right text-[#29211b]">
                <div className="font-semibold">{totals.formatCurrency(item.lineTotal)}</div>
                <div className="text-xs text-[#7c6f64]">
                  {item.quantity || 0} x {totals.formatCurrency(item.amount)}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SummaryBlock({ totals, className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between py-1">
        <span className="text-[#7c6f64]">Subtotal</span>
        <span className="font-semibold text-[#29211b]">{totals.formattedSubtotal}</span>
      </div>
      <div className="flex items-center justify-between py-1">
        <span className="text-[#7c6f64]">CGST 9%</span>
        <span className="font-semibold text-[#29211b]">{totals.formattedCgst}</span>
      </div>
      <div className="flex items-center justify-between py-1">
        <span className="text-[#7c6f64]">SGST 9%</span>
        <span className="font-semibold text-[#29211b]">{totals.formattedSgst}</span>
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-[#d9d1c7] pt-2 text-base">
        <span className="font-semibold text-[#29211b]">Grand Total</span>
        <span className="text-xl font-bold text-[#b45309]">{totals.formattedGrandTotal}</span>
      </div>
      <div className="mt-3 border-t border-[#e7ddd0] pt-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b45309]">
          Amount in words
        </p>
        <p className="mt-2 text-sm font-semibold leading-6 text-[#29211b]">
          {totals.amountInWords}
        </p>
      </div>
    </div>
  );
}

function HeaderLogo({ invoice }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-20 w-32 items-center justify-center overflow-hidden">
        <Image
          src={invoice.logo || "/images/nemnidhi-logo-final.png"}
          alt="Company logo"
          width={128}
          height={80}
          className="h-full w-full object-contain"
          unoptimized
          priority
        />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.32em] text-[rgba(253,230,138,0.8)]">
          GST Invoice
        </p>
        <h1 className="mt-2 text-[2rem] font-semibold leading-none tracking-[0.04em] text-[#fef3c7]">
          {invoice.company.name || "Your Company Name"}
        </h1>
      </div>
    </div>
  );
}

function InvoiceMeta({ invoice, title = "Invoice Summary" }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b45309]">
        {title}
      </p>
      <div className="mt-3 grid gap-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-[#7c6f64]">Invoice No</span>
          <span className="font-semibold text-[#29211b]">
            {invoice.invoiceInfo.invoiceNumber || "INV-0001"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#7c6f64]">Invoice Date</span>
          <span className="font-semibold text-[#29211b]">
            {invoice.invoiceInfo.invoiceDate || "--"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[#7c6f64]">Due Date</span>
          <span className="font-semibold text-[#29211b]">
            {invoice.invoiceInfo.dueDate || "--"}
          </span>
        </div>
      </div>
    </div>
  );
}

function InvoiceTo({ invoice }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b45309]">
        Invoice To
      </p>
      <h3 className="mt-2 text-xl font-semibold text-[#29211b]">
        {invoice.client.name || "Client name"}
      </h3>
      <div className="mt-2 space-y-1 text-sm leading-5 text-[#6b5a4d]">
        <p>{invoice.client.address || "Client address goes here"}</p>
        <p>{invoice.client.contact || "Client contact details"}</p>
        <p>GSTIN: {invoice.client.gstin || "Not provided"}</p>
      </div>
    </div>
  );
}

function FooterNote() {
  return (
    <div className="border-t border-[#e7ddd0] px-8 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b45309]">
        Note
      </p>
      <p className="mt-2 text-sm leading-6 text-[#6b5a4d]">
        Thank you for your business. This invoice includes GST charges as applicable
        under Indian tax rules. Please make payment by the due date mentioned above.
      </p>
    </div>
  );
}

function ClassicTemplate({ invoice, totals, previewRef }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[#e7ddd0] bg-[#ffffff]">
      <div ref={previewRef} className="mx-auto w-full max-w-[794px] bg-[#ffffff] p-0 text-[#29211b]">
        <div className="flex min-h-[1123px] flex-col overflow-hidden border border-[#d9d1c7] bg-[#ffffff]">
          <div
            className="border-b border-[#e7ddd0] px-8 py-7 text-white"
            style={{
              background: "linear-gradient(90deg, #16100c 0%, #241913 52%, #4f2c16 100%)",
            }}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl">
                <HeaderLogo invoice={invoice} />
                <div className="mt-4 space-y-1 text-sm leading-5 text-[#e7e5e4]">
                  <p>{invoice.company.address || "Company address goes here"}</p>
                  <p>{invoice.company.contact || "Company contact details"}</p>
                  <p>GSTIN: {invoice.company.gstin || "Not provided"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-[#e7ddd0] px-8 py-6">
            <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">
              <InvoiceTo invoice={invoice} />
              <div className="border-l border-[#e7ddd0] pl-6">
                <InvoiceMeta invoice={invoice} />
              </div>
            </div>
          </div>

          <div className="flex-1 px-8 py-6">
            <LineItemsTable
              totals={totals}
              headClassName="bg-[#16100c] text-[#f5f5f4]"
              rowEvenClassName="bg-[#ffffff]"
              rowOddClassName="bg-[#faf7f2]"
            />
            <div className="border border-[#e7ddd0] px-4 py-3">
              <div className="ml-auto w-full max-w-[360px] text-sm">
                <SummaryBlock totals={totals} />
              </div>
            </div>
          </div>

          <FooterNote />
        </div>
      </div>
    </div>
  );
}

function MinimalTemplate({ invoice, totals, previewRef }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[#d9d9d9] bg-[#ffffff]">
      <div ref={previewRef} className="mx-auto w-full max-w-[794px] bg-[#ffffff] p-0 text-[#111111]">
        <div className="flex min-h-[1123px] flex-col border border-[#d9d9d9] bg-[#ffffff]">
          <div className="border-b border-[#d9d9d9] px-10 py-10">
            <div className="flex items-start justify-between gap-8">
              <div className="max-w-[58%]">
                <div className="flex h-16 w-36 items-center justify-start overflow-hidden">
                  <Image
                    src={invoice.logo || "/images/nemnidhi-logo-final.png"}
                    alt="Company logo"
                    width={144}
                    height={64}
                    className="h-full w-full object-contain"
                    unoptimized
                    priority
                  />
                </div>
                <h1 className="mt-4 text-[2.2rem] font-semibold tracking-[-0.03em] text-[#111111]">
                  {invoice.company.name || "Your Company Name"}
                </h1>
                <div className="mt-3 space-y-1 text-sm leading-6 text-[#525252]">
                  <p>{invoice.company.address || "Company address goes here"}</p>
                  <p>{invoice.company.contact || "Company contact details"}</p>
                  <p>GSTIN: {invoice.company.gstin || "Not provided"}</p>
                </div>
              </div>
              <div className="min-w-[230px] border-l border-[#d9d9d9] pl-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#737373]">
                  Tax Invoice
                </p>
                <div className="mt-5 grid gap-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#737373]">Invoice No</span>
                    <span className="font-semibold">{invoice.invoiceInfo.invoiceNumber || "INV-0001"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#737373]">Invoice Date</span>
                    <span className="font-semibold">{invoice.invoiceInfo.invoiceDate || "--"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#737373]">Due Date</span>
                    <span className="font-semibold">{invoice.invoiceInfo.dueDate || "--"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 border-b border-[#d9d9d9] px-10 py-8 md:grid-cols-[1fr_260px]">
            <InvoiceTo invoice={invoice} />
            <div className="rounded-2xl bg-[#f6f6f6] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#737373]">
                Invoice Summary
              </p>
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#737373]">Items</span>
                  <span className="font-semibold">{totals.items.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#737373]">Client GSTIN</span>
                  <span className="font-semibold">{invoice.client.gstin || "Not provided"}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 px-10 py-8">
            <LineItemsTable
              totals={totals}
              headClassName="bg-[#111111] text-[#ffffff]"
              rowEvenClassName="bg-[#ffffff]"
              rowOddClassName="bg-[#fafafa]"
            />
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
              <div className="border-t border-[#d9d9d9] pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#737373]">
                  Note
                </p>
                <p className="mt-3 text-sm leading-6 text-[#525252]">
                  Thank you for your business. This invoice includes GST charges as applicable under Indian tax rules.
                </p>
              </div>
              <div className="border border-[#d9d9d9] p-5">
                <SummaryBlock totals={totals} className="text-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PremiumTemplate({ invoice, totals, previewRef }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[#d7c3a6] bg-[#fffaf3]">
      <div ref={previewRef} className="mx-auto w-full max-w-[794px] bg-[#fffaf3] p-0 text-[#241914]">
        <div className="flex min-h-[1123px] flex-col border border-[#d7c3a6] bg-[linear-gradient(180deg,#fffaf3_0%,#fffefb_100%)]">
          <div className="border-b border-[#e5d3bc] px-8 py-8">
            <div className="flex items-start justify-between gap-8">
              <div className="max-w-[58%]">
                <div className="flex h-18 w-36 items-center justify-start overflow-hidden">
                  <Image
                    src={invoice.logo || "/images/nemnidhi-logo-final.png"}
                    alt="Company logo"
                    width={144}
                    height={72}
                    className="h-full w-full object-contain"
                    unoptimized
                    priority
                  />
                </div>
                <h1 className="mt-3 font-serif text-[2.3rem] font-semibold tracking-[0.02em] text-[#5f3a1d]">
                  {invoice.company.name || "Your Company Name"}
                </h1>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.28em] text-[#b76a22]">
                  Premium GST Invoice
                </p>
                <div className="mt-4 space-y-1 text-sm leading-6 text-[#6b5a4d]">
                  <p>{invoice.company.address || "Company address goes here"}</p>
                  <p>{invoice.company.contact || "Company contact details"}</p>
                  <p>GSTIN: {invoice.company.gstin || "Not provided"}</p>
                </div>
              </div>
              <div className="min-w-[240px] rounded-2xl border border-[#e5d3bc] bg-[#ffffff] p-5 shadow-[0_12px_30px_rgba(95,58,29,0.08)]">
                <InvoiceMeta invoice={invoice} title="Invoice Summary" />
              </div>
            </div>
          </div>

          <div className="grid gap-6 border-b border-[#e5d3bc] px-8 py-6 md:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-[#eadbc8] bg-[#ffffff] p-5">
              <InvoiceTo invoice={invoice} />
            </div>
            <div className="rounded-2xl border border-[#eadbc8] bg-[#fff7ea] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b76a22]">
                Amount in words
              </p>
              <p className="mt-3 text-base font-semibold leading-7 text-[#241914]">
                {totals.amountInWords}
              </p>
            </div>
          </div>

          <div className="flex-1 px-8 py-6">
            <LineItemsTable
              totals={totals}
              headClassName="bg-[#5f3a1d] text-[#fffaf3]"
              rowEvenClassName="bg-[#ffffff]"
              rowOddClassName="bg-[#fffaf3]"
            />
            <div className="mt-6 flex justify-end">
              <div className="w-full max-w-[360px] rounded-2xl border border-[#eadbc8] bg-[#ffffff] p-5">
                <div className="flex items-center justify-between py-1">
                  <span className="text-[#7c6f64]">Subtotal</span>
                  <span className="font-semibold text-[#29211b]">{totals.formattedSubtotal}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-[#7c6f64]">CGST 9%</span>
                  <span className="font-semibold text-[#29211b]">{totals.formattedCgst}</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className="text-[#7c6f64]">SGST 9%</span>
                  <span className="font-semibold text-[#29211b]">{totals.formattedSgst}</span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#eadbc8] pt-3 text-base">
                  <span className="font-semibold text-[#29211b]">Grand Total</span>
                  <span className="text-xl font-bold text-[#b76a22]">{totals.formattedGrandTotal}</span>
                </div>
              </div>
            </div>
          </div>

          <FooterNote />
        </div>
      </div>
    </div>
  );
}

export function InvoicePreview({ invoice, totals, previewRef, template }) {
  const activeTemplate = template || "classic";

  return (
    <div className="rounded-[2rem] border border-[#e7ddd0] bg-[rgba(255,255,255,0.8)] p-4 shadow-[0_24px_70px_rgba(28,25,23,0.08)] backdrop-blur md:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b45309]">
            Live preview
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#29211b]">
            {INVOICE_TEMPLATES.find((item) => item.id === activeTemplate)?.name || "Professional GST invoice"}
          </h2>
        </div>
        <div className="rounded-full border border-[#e7ddd0] bg-[#faf7f2] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#6b5a4d]">
          Template preview
        </div>
      </div>

      {activeTemplate === "minimal" ? (
        <MinimalTemplate invoice={invoice} totals={totals} previewRef={previewRef} />
      ) : activeTemplate === "premium" ? (
        <PremiumTemplate invoice={invoice} totals={totals} previewRef={previewRef} />
      ) : (
        <ClassicTemplate invoice={invoice} totals={totals} previewRef={previewRef} />
      )}
    </div>
  );
}
