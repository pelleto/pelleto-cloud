import Header, {
  type NavigationSection,
} from "@/components/ui/hero-01-utils/header";
import HeroSection, {
  type AvatarList,
} from "@/components/ui/hero-01-utils/hero";
import BrandSlider, {
  type BrandList,
} from "@/components/ui/hero-01-utils/brand-slider";

const navigationData: NavigationSection[] = [
  { title: "Home", href: "#", isActive: true },
  { title: "Platform", href: "#" },
  { title: "Product", href: "#" },
  { title: "Pricing", href: "#" },
  { title: "About", href: "#" },
];

const avatarList: AvatarList[] = [
  { tint: "from-[#2b55ea] to-[#15268f]" },
  { tint: "from-[#ff5a1f] to-[#c7390c]" },
  { tint: "from-[#ffc93c] to-[#e0a600]" },
  { tint: "from-[#9fd4e3] to-[#3a5bf0]" },
];

const brandList: BrandList[] = [
  { name: "NordiQ" },
  { name: "Frost Co" },
  { name: "SnowPro" },
  { name: "Boréal" },
  { name: "Blanchon" },
  { name: "Yukon Ops" },
];

export default function AgencyHeroSection() {
  return (
    <div className="relative">
      <Header navigationData={navigationData} />
      <main>
        <HeroSection avatarList={avatarList} />
        <BrandSlider brandList={brandList} />
      </main>
    </div>
  );
}
