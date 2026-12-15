import { PaymentMethods } from "./PaymentMethod";

export function Payment() {
  return (
    <section className="px-8 md:px-18 py-16 bg-card">
      <div className="mb-12 text-center">
        <p className="uppercase text-sm font-bold text-green tracking-widest">
          Trusted & Secure payments
        </p>
        <h2 className="font-semibold my-2">
          Choose your preferred payment method
        </h2>
        <p className="text-muted">
          Checkout is handled by Kora over an encrypted, PCI-DSS connection. Pay
          with your card or a bank transfer — your card details never touch our
          servers.
        </p>
      </div>

      <PaymentMethods />
    </section>
  );
}
