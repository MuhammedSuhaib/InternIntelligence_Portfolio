import Image from "next/image";
import { Merienda } from "next/font/google";
import { getPortfolioData } from "@/lib/data";

const merienda = Merienda({ subsets: ["latin"], weight: ["400", "700"] });

export default async function Technologies() {
  const { skills } = await getPortfolioData();

  return (
    <div className="h-full w-full max-w-screen-lg flex flex-col items-center justify-center gap-6 py-10">
      <h1
        className={`${merienda.className} pb-5 text-4xl md:text-6xl mt-6 bg-gradient-to-br from-fuchsia-400 via-violet-600 to-emerald-300 text-transparent bg-clip-text hover:bg-gradient-to-tl hover:to-fuchsia-950`}
      >
        Technologies
      </h1>
      <ul className="flex flex-wrap justify-center gap-14 text-2xl bg-gradient-to-br from-fuchsia-400 via-violet-600 to-emerald-300 text-transparent bg-clip-text hover:bg-gradient-to-tl hover:to-fuchsia-950">
        {skills.map(({ src, alt, name }: { src: string; alt: string; name: string }) => (
          <li key={name} className="flex flex-col items-center transition-transform hover:animate-spin-clockwise">
            <Image src={src} alt={alt} width={100} height={100} />
            <p className="text-center mt-2">{name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
