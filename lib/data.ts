export async function getPortfolioData() {
  const res = await fetch("https://muhammadsuhaibapi.netlify.app/", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch portfolio data");
  return res.json();
}
