import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { Craftsmanship } from "@/components/sections/craftsmanship";
import { CuratedForYou } from "@/components/sections/curated-for-you";
import { Hero } from "@/components/sections/hero";
import { NewArrivals } from "@/components/sections/new-arrivals";
import { ShopByCategory } from "@/components/sections/shop-by-category";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <CuratedForYou />
        <ShopByCategory />
        <NewArrivals />
        <Craftsmanship />
      </main>
    </>
  );
}
