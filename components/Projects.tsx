import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { Merienda } from "next/font/google";
import { getPortfolioData } from "@/lib/data";

const merienda = Merienda({ subsets: ["latin"], weight: ["400", "700"] });

function isVideoEmbed(url: string) {
  return url.includes("youtube.com/embed") || url.includes("player.vimeo.com");
}

export default async function Projects() {
  const { portfolio } = await getPortfolioData();

  return (
    <div
      id="pro"
      className="flex flex-col items-center justify-center gap-6 px-6 py-10"
    >
      <h1
        className={`${merienda.className} mt-6 bg-gradient-to-br from-fuchsia-400 via-violet-600 to-emerald-300 bg-clip-text pb-16 text-6xl text-transparent`}
      >
        Projects
      </h1>
      <ul>
        <li className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {portfolio.map((project: { link: string; title: string; description: string; image: string }, index: number) => (
            <Card
              key={index}
              className="transform overflow-hidden transition animate-duration-faster hover:animate-blink"
            >
              <CardHeader className="p-0">
                {isVideoEmbed(project.image) ? (
                  <iframe
                    src={project.image}
                    width="400"
                    height="200"
                    className="h-48 w-full rounded-t-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <Image
                      src={project.image}
                      width={400}
                      height={200}
                      alt={project.title}
                      className="h-48 w-full rounded-t-lg object-cover"
                    />
                  </a>
                )}
              </CardHeader>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <CardContent className="bg-[#b916fa1f] p-4">
                  <CardTitle className="text-center text-lg font-semibold text-white">
                    {project.title}
                  </CardTitle>
                </CardContent>
                <CardFooter className="p-4 text-center text-sm text-white">
                  {project.description}
                </CardFooter>
              </a>
            </Card>
          ))}
        </li>
      </ul>
    </div>
  );
}
