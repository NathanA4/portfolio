import { RotateCcw } from "lucide-react";
import { useReducer } from "react";
import { AMOUNT, formatCents, initialPayments, paymentsReducer, type LogEntry, type PaymentState } from "../lib/payments";

const LOG_TEXT: Record<LogEntry["kind"], { status: string; text: string }> = {
  charged: { status: "201", text: "Charged" },
  lost: { status: "timeout", text: "Charged, but the response was lost" },
  replayed: { status: "201", text: "Already processed. Returned the first result" },
  duplicate: { status: "201", text: "Charged again" },
};

function message(s: PaymentState): string {
  const last = s.log[s.log.length - 1];
  switch (last?.kind) {
    case "charged":
      return "Payment went through. Now retry it, as if you weren't sure it had worked.";
    case "lost":
      return "The customer was charged, but the app never heard back. It can't tell, so it has to retry.";
    case "replayed":
      return "The server recognized the key and returned the first result. No second charge.";
    case "duplicate":
      return "The server treated the retry as a new payment. The customer paid more than once.";
    default:
      return "Send a payment, then retry it and watch the balance.";
  }
}

export function PaymentDemo() {
  const [s, dispatch] = useReducer(paymentsReducer, true, initialPayments);
  const broke = s.balance < AMOUNT;
  const duplicates = s.ledger.filter((e) => e.duplicate).length;
  const lastKind = s.log[s.log.length - 1]?.kind;
  const button =
    "w-full rounded-xl border border-line bg-bg px-4 py-2.5 text-left text-[14px] transition-colors hover:border-fg/40 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-line";

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-[17rem_1fr]">
      <div className="flex flex-col gap-5 border-b border-line bg-surface/50 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <div className="space-y-2">
          <button type="button" className={button} disabled={broke} onClick={() => dispatch({ type: "pay", loseResponse: false })}>
            Pay {formatCents(AMOUNT)}
          </button>
          <button type="button" className={button} disabled={broke} onClick={() => dispatch({ type: "pay", loseResponse: true })}>
            Pay, but lose the response
          </button>
          <button
            type="button"
            className={button}
            disabled={!s.lastKey || (broke && !s.protectedMode)}
            onClick={() => dispatch({ type: "retry" })}
          >
            Retry the last payment
          </button>
        </div>

        <div className="border-t border-line pt-4">
          <label className="flex cursor-pointer items-center justify-between gap-4 text-[13px]">
            Duplicate protection
            <input
              type="checkbox"
              role="switch"
              checked={s.protectedMode}
              onChange={(e) => dispatch({ type: "protect", on: e.target.checked })}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="relative h-5 w-9 shrink-0 rounded-full bg-line transition-colors peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent"
            >
              <span
                className={`absolute left-0 top-0.5 h-4 w-4 rounded-full bg-bg shadow transition-transform ${s.protectedMode ? "translate-x-[18px]" : "translate-x-0.5"}`}
              />
            </span>
          </label>
          <p className="mt-2 text-[12px] leading-snug text-muted">
            {s.protectedMode
              ? "The server remembers each payment key. Turn this off to see what goes wrong."
              : "The server ignores payment keys, so every request is a new charge."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch({ type: "reset" })}
          disabled={!s.log.length}
          className="mt-auto inline-flex items-center gap-1.5 self-start text-[13px] text-muted transition-colors hover:text-fg disabled:opacity-45"
        >
          <RotateCcw size={13} aria-hidden="true" /> Start over
        </button>
      </div>

      <div className="min-w-0 p-5 sm:p-6">
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {[
            { k: "Balance", v: formatCents(s.balance), warn: false },
            { k: "Payments", v: String(s.payments), warn: false },
            { k: "Charges", v: String(s.ledger.length), warn: duplicates > 0 },
          ].map((m) => (
            <div key={m.k} className="bg-bg p-3 sm:p-4">
              <dt className="text-[12px] text-muted">{m.k}</dt>
              <dd className={`mt-1 font-mono text-[17px] sm:text-[20px] ${m.warn ? "text-[rgb(var(--heat))]" : ""}`}>{m.v}</dd>
            </div>
          ))}
        </dl>

        <p
          aria-live="polite"
          className={`mt-4 min-h-[3rem] text-[14px] leading-relaxed ${lastKind === "duplicate" ? "text-[rgb(var(--heat))]" : "text-fg/85"}`}
        >
          {message(s)}
          {broke && " The balance is used up, so start over to keep going."}
        </p>

        <div className="mt-4 grid gap-6 xl:grid-cols-2">
          <div className="min-w-0">
            <h4 className="eyebrow">Requests</h4>
            <ol className="mt-3 max-h-[13rem] overflow-y-auto xl:h-[13rem] border-t border-line" tabIndex={0} aria-label="Request log, newest first">
              {s.log.length === 0 && <li className="py-3 text-[13px] text-muted">No requests yet.</li>}
              {[...s.log].reverse().map((e) => (
                <li key={e.id} className="border-b border-line py-2.5 text-[13px]">
                  <p className="flex justify-between gap-3 font-mono text-[11px] text-muted">
                    <span>key {e.key}</span>
                    <span className={e.kind === "lost" ? "text-accent" : ""}>{LOG_TEXT[e.kind].status}</span>
                  </p>
                  <p className={`mt-0.5 ${e.kind === "duplicate" ? "text-[rgb(var(--heat))]" : ""}`}>{LOG_TEXT[e.kind].text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0">
            <h4 className="eyebrow">Ledger</h4>
            <ol className="mt-3 max-h-[13rem] overflow-y-auto xl:h-[13rem] border-t border-line" tabIndex={0} aria-label="Ledger entries, newest first">
              {s.ledger.length === 0 && <li className="py-3 text-[13px] text-muted">No entries yet.</li>}
              {[...s.ledger].reverse().map((e) => (
                <li key={e.id} className="border-b border-line py-2.5 text-[13px]">
                  <p className="flex justify-between gap-3 font-mono text-[11px] text-muted">
                    <span>entry {e.id}</span>
                    <span className={e.duplicate ? "text-[rgb(var(--heat))]" : ""}>{e.duplicate ? "duplicate" : e.key}</span>
                  </p>
                  <p className="mt-0.5 flex justify-between gap-3">
                    <span>Customer</span>
                    <span className="font-mono text-[12px]">{formatCents(-e.amount)}</span>
                  </p>
                  <p className="flex justify-between gap-3">
                    <span>Merchant</span>
                    <span className="font-mono text-[12px]">+{formatCents(e.amount)}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
