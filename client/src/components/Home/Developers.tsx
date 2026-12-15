import {ApiExample} from "./ApiExample";

export function Developers() {
  return (
    <section className="bg-bg-dark py-20 px-8 md:px-18 flex flex-col md:flex-row items-start gap-14 justify-between">
      <div>
        <p className="uppercase text-sm font-bold text-green tracking-wider">
          For developers
        </p>
        <h2 className="font-semibold my-2 text-white">
          Built for developers. <br /> Ready to Scale.
        </h2>
        <p className="text-muted-light">
          Bring number and email workflows into your product with a
          straightforward API.
        </p>
        <ul className="flex flex-col gap-4 my-8 text-white list-disc ml-4 indent-2" >
            <li>API documentation and examples</li>
            <li>API key management</li>
            <li>Integration support</li>
            <li>Usage Statistics</li>
        </ul>
        <button className="rounded-md px-4 py-3 text-sm font-bold transition hover:-translate-y-px bg-background hover:bg-muted-light text-black">Explort developer docs</button>
      </div>

      <ApiExample />


    </section>
  );
}
