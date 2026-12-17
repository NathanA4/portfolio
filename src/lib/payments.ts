// Small in-browser model of idempotent payments, used by the TransactionHub demo.
// Amounts are integer cents, so arithmetic is exact.
export const AMOUNT = 2500;
export const OPENING_BALANCE = 20000;

export type LogEntry = {
  id: number;
  key: string;
  kind: "charged" | "lost" | "replayed" | "duplicate";
};

export type LedgerEntry = { id: number; key: string; amount: number; duplicate: boolean };

export type PaymentState = {
  protectedMode: boolean;
  balance: number;
  payments: number;
  lastKey: string | null;
  /** Keys the server has already processed. Only consulted when protection is on. */
  processed: string[];
  log: LogEntry[];
  ledger: LedgerEntry[];
};

export type PaymentAction =
  | { type: "pay"; loseResponse: boolean }
  | { type: "retry" }
  | { type: "protect"; on: boolean }
  | { type: "reset" };

export const initialPayments = (protectedMode = true): PaymentState => ({
  protectedMode,
  balance: OPENING_BALANCE,
  payments: 0,
  lastKey: null,
  processed: [],
  log: [],
  ledger: [],
});

function charge(s: PaymentState, key: string, kind: LogEntry["kind"]): PaymentState {
  return {
    ...s,
    balance: s.balance - AMOUNT,
    processed: [...s.processed, key],
    log: [...s.log, { id: s.log.length + 1, key, kind }],
    ledger: [...s.ledger, { id: s.ledger.length + 1, key, amount: AMOUNT, duplicate: kind === "duplicate" }],
  };
}

export function paymentsReducer(s: PaymentState, action: PaymentAction): PaymentState {
  switch (action.type) {
    case "pay": {
      if (s.balance < AMOUNT) return s;
      const key = `pay_${s.payments + 1}`;
      return charge({ ...s, payments: s.payments + 1, lastKey: key }, key, action.loseResponse ? "lost" : "charged");
    }
    case "retry": {
      const key = s.lastKey;
      if (!key) return s;
      if (s.protectedMode && s.processed.includes(key)) {
        return { ...s, log: [...s.log, { id: s.log.length + 1, key, kind: "replayed" }] };
      }
      return s.balance < AMOUNT ? s : charge(s, key, "duplicate");
    }
    case "protect":
      return initialPayments(action.on);
    case "reset":
      return initialPayments(s.protectedMode);
  }
}

export const formatCents = (cents: number) =>
  `${cents < 0 ? "−" : ""}$${Math.floor(Math.abs(cents) / 100)}.${String(Math.abs(cents) % 100).padStart(2, "0")}`;
