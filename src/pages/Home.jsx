import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import BannerSlider from '../components/BannerSlider.jsx';
import Reveal from '../components/Reveal.jsx';
import { Hero, StatsStrip, ExamCategories, Centres, Highlights, ResultsShowcase, Resources, Testimonials, YouTube } from '../components/HomeSections.jsx';

export function Home() {
  const banners = useApi(api.banners);
  return (
    <>
      {banners.data && <BannerSlider banners={banners.data} />}
      <Hero />
      <StatsStrip />
      <Reveal><ExamCategories /></Reveal>
      <Reveal><Centres /></Reveal>
      <Reveal><Highlights /></Reveal>
      <Reveal><ResultsShowcase /></Reveal>
      <Reveal><Resources /></Reveal>
      <Reveal><Testimonials /></Reveal>
      <Reveal><YouTube /></Reveal>
    </>
  );
}
