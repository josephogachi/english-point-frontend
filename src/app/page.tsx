import ClientPage from './ClientPage'

async function getHomePageData() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/pages/home', {
      cache: 'no-store',
    });
    
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    return null;
  }
}

export default async function Home() {
  const pageData = await getHomePageData();

  // Bulletproof object construction with fallbacks
  const heroData = {
    title: pageData?.content?.hero_title || 'Welcome To English Point Residency',
    videoUrl: pageData?.media?.hero_video_url || null,
    siteLogo: pageData?.global?.site_logo || null, 
    bookingCertUrl: pageData?.global?.booking_cert_url || null, // Pulls your uploaded certificate from the API
  };

  // Pass it specifically as 'heroData' to match ClientPage
  return <ClientPage heroData={heroData} />;
}