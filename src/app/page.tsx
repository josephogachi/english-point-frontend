import ClientPage from './ClientPage'

// Fetch CMS data from Laravel securely on the server
async function getHomePageData() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/pages/home', {
      cache: 'no-store', // Ensures immediate updates when you save in Filament
    });
    
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("Failed to fetch CMS data:", error);
    return null;
  }
}

export default async function Home() {
  const pageData = await getHomePageData();

  // Map the fetched data, with fallbacks just in case the API is offline
  const heroData = {
    title: pageData?.content?.hero_title || 'Welcome To English Point Residency',
    videoUrl: pageData?.media?.hero_video_url || null,
  };

  return <ClientPage heroData={heroData} />;
}