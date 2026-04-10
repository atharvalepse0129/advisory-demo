import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { ActionButton } from "@/components/ui/action-button";
import { Panel } from "@/components/ui/panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClientById, getQuotationById } from "@/lib/mock-storage";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function QuotationDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const quotation = getQuotationById(id);

  if (!quotation) {
    notFound();
  }

  const client = getClientById(quotation.clientId);

  return (
    <AppShell
      title={quotation.quotationNumber}
      description="Quotation detail with service scope, pricing, terms, and client context."
      actions={
        <>
          <ActionButton href="/invoices/inv-1001">
            Convert to invoice
          </ActionButton>
          <ActionButton variant="secondary">Send by email</ActionButton>
        </>
      }
    >
      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel
          eyebrow="Commercial Detail"
          title={quotation.extractedIntent}
          description={quotation.sourceText}
        >
          <div className="grid gap-4 rounded-[28px] bg-slate-50 p-5 md:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Client</p>
              <p className="mt-2 font-semibold text-slate-900">
                {client?.companyName ?? "Unknown client"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Issued</p>
              <p className="mt-2 font-semibold text-slate-900">
                {formatDateTime(quotation.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Status</p>
              <div className="mt-2">
                <StatusBadge status={quotation.status} />
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {quotation.lineItems.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-slate-200 bg-white px-5 py-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <p className="font-semibold text-slate-900">
                    {formatCurrency(item.amount)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel
            eyebrow="Summary"
            title="Pricing and terms"
            description="Compact detail card for proposal reviews."
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrency(quotation.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>GST</span>
                <span>{formatCurrency(quotation.taxAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-semibold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(quotation.total)}</span>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {quotation.terms.map((term) => (
                <div
                  key={term}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600"
                >
                  {term}
                </div>
              ))}
            </div>
          </Panel>

          <Panel
            eyebrow="Delivery"
            title="Communication status"
            description="Mock send and approval states ready for automation."
          >
            <div className="space-y-3">
              <div className="rounded-3xl bg-slate-50 px-5 py-4">
                <p className="text-sm font-semibold text-slate-900">Email status</p>
                <p className="mt-1 text-sm text-slate-600">
                  {quotation.sentAt ? "Sent by email" : "Not sent"}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 px-5 py-4">
                <p className="text-sm font-semibold text-slate-900">WhatsApp status</p>
                <p className="mt-1 text-sm text-slate-600">
                  {quotation.openedAt ? "Viewed by client" : "Not yet opened"}
                </p>
              </div>
            </div>
          </Panel>
        </div>
      </section>
    </AppShell>
  );
}
