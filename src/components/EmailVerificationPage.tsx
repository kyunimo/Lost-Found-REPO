import { CheckCircle2, XCircle } from "lucide-react";

type EmailVerificationPageProps = {
  verified: boolean;
  onContinue: () => void;
};

export function EmailVerificationPage({ verified, onContinue }: EmailVerificationPageProps) {
  return (
    <main className="min-h-dvh bg-gray-50 flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-sm sm:p-10">
        <img src={`${import.meta.env.BASE_URL}sti-logo.svg`} alt="STI College logo" className="mx-auto mb-7 h-16 w-16 rounded-2xl object-cover" />
        <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full ${verified ? "bg-emerald-50" : "bg-red-50"}`}>
          {verified
            ? <CheckCircle2 size={34} className="text-emerald-600" />
            : <XCircle size={34} className="text-red-500" />}
        </div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">STI College Gensan</p>
        <h1 className="mb-3 text-2xl font-bold text-gray-900">
          {verified ? "Email verified!" : "Verification link invalid"}
        </h1>
        <p className="mb-7 text-sm leading-6 text-gray-500">
          {verified
            ? "Your email address has been confirmed. Continue to sign in and use the Campus Lost & Found portal."
            : "This verification link may have expired or already been used. Continue to the website and sign in, or request a new confirmation email."}
        </p>
        <button
          onClick={onContinue}
          className="w-full rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
        >
          Continue to website
        </button>
      </section>
    </main>
  );
}
