import { Link } from "react-router-dom";
import { Button } from "../common/Button";

export function CTA() {
  return (
    <section className="px-8 md:px-18 py-16">
      <div className="px-6 py-6 md:px-12 md:py-12 bg-bg-dark rounded-2xl flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div>
          <h2 className="font-semibold my-2 text-white">
            Get your next{" "}
            <span className="text-green-light">virtual number</span> <br />{" "}
            under five minutes
          </h2>
          <p className="text-muted-light">
            Free to register. Top up at your convenience. <br /> No commitment,
            no minimum thresshold.
          </p>
        </div>
        <div className="flex gap-3 flex-col items-start md:flex-row md:items-center">
          <Button text="Get Started" to="/register" />
          <Link
            className="text-sm font-bold text-white border border-border rounded py-2 px-3 transition hover:-translate-y-px "
            to="/login"
          >
            Login <span className="ml-1.75">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
