import { Merienda } from "next/font/google";
import { getPortfolioData } from "@/lib/data";

const merienda = Merienda({ subsets: ["latin"], weight: ["400", "700"] });

export default async function Main() {
  const { profile } = await getPortfolioData();

  return (
    <div className="flex flex-col items-center justify-center text-white">
      <h1 className="to-emerald-300hover:to-fuchsia-950 bg-gradient-to-br from-fuchsia-400 via-violet-600 bg-clip-text text-center text-5xl text-transparent hover:bg-gradient-to-tl sm:text-7xl">
        {profile.name}
      </h1>
      <h2
        className={`${merienda.className} ml-7 mt-6 bg-gradient-to-br from-fuchsia-400 via-violet-600 to-emerald-300 bg-clip-text text-4xl text-transparent hover:bg-gradient-to-tl hover:to-fuchsia-950 md:ml-0`}
      >
        &lt; {profile.role} /&gt;
      </h2>

      <p className="mt-11 flex w-3/4 max-w-screen-md justify-center text-center text-xl whitespace-pre-line">
        {profile.bio}
      </p>
    </div>
  );
}
