
import { DepositForm } from "../../components/user/deposit/DepositForm";
import { HowItWorks } from "../../components/user/deposit/HowItWorks";

export function Deposit() {


  return (
    <>
      <title>Numly Virtual | Deposit</title>

      <div className="max-w-2xl space-y-5">
        <div>
          <h1 className="text-2xl font-semibold text-primary">
            Deposit Funds
          </h1>

          <p className="mt-1 text-sm text-muted-light">
            Fund your wallet to purchase virtual numbers and other services.
          </p>
        </div>

        <DepositForm  />

        <HowItWorks />
      </div>
    </>
  );
}
