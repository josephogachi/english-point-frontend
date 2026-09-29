import ClientPage from './ClientPage'

async function getHomePageData() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/pages/home', {
      cache: 'no-store',
    });
    
    if (!res.ok) {
      console.error("API Fetch Error:", res.status, res.statusText);
      return null;
    }
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.error("Network Error:", error);
    return null;
  }
}

export default async function Home() {
  const pageData = await getHomePageData();

  // Bulletproof object construction pulling every piece of data from your Laravel API
  const heroData = {
    title: pageData?.content?.hero_title || 'Welcome To English Point Residency',
    videoUrl: pageData?.media?.hero_video_url || null,
    siteLogo: pageData?.global?.site_logo || null, 
    bookingCertUrl: pageData?.global?.booking_cert_url || null, 
    
    // NEW: Pulling the uploaded sections and attractions list
    villasBgUrl: pageData?.media?.villas_bg_url || null,
    aboutImageUrl: pageData?.media?.about_image_url || null,
    attractionsBgUrl: pageData?.global?.attractions_bg_url || null,
    attractions: pageData?.attractions || [], 
  };

  return <ClientPage heroData={heroData} />;
}