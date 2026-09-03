import * as Progress from "@radix-ui/react-progress";

const loading = () => {
  return (
    <main className="min-h-screen bg-[#07121d] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="w-64">
          <Progress.Root
            value={null}
            className="relative overflow-hidden rounded-full h-2 bg-[#0F2133]/50 border border-white/10"
          >
            <Progress.Indicator
              className="bg-linear-to-r from-[#A0D4EA] to-[#00D4FF] h-full transition-all animate-pulse"
              style={{ width: "50%" }}
            />
          </Progress.Root>
        </div>
        <p className="text-[#A0D4EA] text-sm font-medium">Loading ...</p>
      </div>
    </main>
  );
};

export default loading;
