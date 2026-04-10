import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { ActionButton } from "@/components/ui/action-button";
import { Panel } from "@/components/ui/panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { getClientById, getInvoices, getQuotationById } from "@/lib/mock-storage";
import { formatCurrency, formatDateTime } from "@/lib/format";

export default async function InvoiceDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const invoice = getInvoices().find((item) => item.id === id);

  if (!invoice) {
    notFound();
  }

  const client = getClientById(invoice.clientId);
  const quotation = getQuotationById(invoice.quotationId);

  return (
    <AppShell
      title={invoice.invoiceNumber}
      description="Invoice detail view for payment tracking, due dates, and commercial follow-up."
      actions={
        <>
          <ActionButton>Record payment</ActionButton>
          <ActionButton variant="secondary">Send reminder</ActionButton>
        </>
      }
    >
      <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Panel
          eyebrow="Invoice"
          title={client?.companyName ?? "Invoice Detail"}
          description={`Linked quotation ${quotation?.quotationNumber ?? invoice.quotationId}`}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Issued</p>
              <p className="mt-2 font-semibold text-slate-900">
                {formatDateTime(invoice.issueDate)}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Due date</p>
              <p className="mt-2 font-semibold text-slate-900">
                {formatDateTime(invoice.dueDate)}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {invoice.lineItems.map((item) => (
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
            eyebrow="Collections"
            title="Payment summary"
            description="Compact finance card for follow-up and collections."
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Status</span>
              <StatusBadge status={invoice.paymentStatus} />
            </div>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>GST</span>
                <span>{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-lg font-semibold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </Panel>

          <Panel
            eyebrow="Notes"
            title="Internal follow-up"
            description="Operational notes often sit beside payment tracking in advisory workflows."
          >
            <div className="space-y-3">
              {[
                invoice.paymentStatus === "paid"
                  ? `Paid on ${formatDateTime(invoice.paidAt ?? invoice.issueDate)}`
                  : `Due on ${formatDateTime(invoice.dueDate)}`,
                `Tax rate applied: ${invoice.taxPercent}%`
              ].map((note) => (
                <div
                  key={note}
                  className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600"
                >
                  {note}
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </AppShell>
  );
}
