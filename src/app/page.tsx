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

  const heroData = {
    title: pageData?.content?.hero_title || 'Welcome To English Point Residency',
    videoUrl: pageData?.media?.hero_video_url || null,
    siteLogo: pageData?.global?.site_logo || null, 
    bookingCertUrl: pageData?.global?.booking_cert_url || null, 
    
    villasBgUrl: pageData?.media?.villas_bg_url || null,
    aboutImageUrl: pageData?.media?.about_image_url || null,
    attractionsBgUrl: pageData?.global?.attractions_bg_url || null,
    attractions: pageData?.attractions || [], 
    
    // THIS IS THE CRITICAL LINE! If this is missing, Next.js won't see your uploaded suite.
    suites: pageData?.suites || [], 
  };

  return <ClientPage heroData={heroData} />;
}