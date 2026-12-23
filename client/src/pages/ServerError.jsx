// import { useNavigate } from 'react-router-dom';
import { HiOutlineExclamationTriangle } from "react-icons/hi2";

export default function ServerError() {
  const handleRetry = () => {
    const previousPage = sessionStorage.getItem("previousPage");

    if (previousPage) {
      sessionStorage.removeItem("previousPage");
      window.location.assign(previousPage);
    } else {
      window.location.assign("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-head px-6 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10">
        <HiOutlineExclamationTriangle size={40} className="text-red-400" />
      </div>

      <h1 className="text-2xl font-bold text-primary">Connection Problem</h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        We are having trouble connecting to Numly at the moment. Please check
        your internet connection and try again.
      </p>

      <p className="mt-2 max-w-md text-sm text-muted">
        If the problem persists, please contact our support team.
      </p>

      <button
        type="button"
        onClick={handleRetry}
        className="mt-7 rounded-lg bg-secondary px-8 py-3 text-sm font-semibold text-white transition hover:opacity-80"
      >
        Try Again
      </button>
    </div>
  );
}
