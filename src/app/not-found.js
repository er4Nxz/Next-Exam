import Link from "next/link";
import * as Separator from "@radix-ui/react-separator";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        <div className="text-center space-y-6">
          <div className="text-7xl font-bold text-slate-950">404</div>

          <Separator.Root className="bg-slate-200 h-px" />

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-950">
              Page Not Found
            </h1>
            <p className="text-slate-600 text-sm">
              Sorry, the page you're looking for doesn't exist.
            </p>
          </div>

          <Separator.Root className="bg-slate-200 h-px" />

          <Link
            href="/"
            className="inline-block bg-slate-950 text-white rounded-lg px-6 py-3 font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
