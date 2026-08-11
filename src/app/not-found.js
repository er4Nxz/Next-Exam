import Link from "next/link";
import * as Separator from "@radix-ui/react-separator";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#07121d] p-4">
      <div className="max-w-md w-full rounded-lg border border-white/10 bg-[#071c27]/90 p-8 shadow-sm shadow-black/40">
        <div className="text-center space-y-6">
          <div className="text-7xl text-white">404</div>

          <Separator.Root className="bg-white/5 h-px" />

          <div className="space-y-2">
            <h1 className="text-2xl text-white">Page Not Found</h1>
            <p className="text-[#B2C6D8] text-sm">
              Sorry, the page you're looking for doesn't exist.
            </p>
          </div>

          <Separator.Root className="bg-white/5 h-px" />

          <Link
            href="/"
            className="inline-block rounded-[28px] border border-white/10 bg-white/5 px-6 py-3 text-sm text-[#E7F3FF] transition duration-200 hover:border-[#0C809E] hover:bg-[#0C809E]/10"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
