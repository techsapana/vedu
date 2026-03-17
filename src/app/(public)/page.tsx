import MainSection from "./(root components)/components/MainSection";
import HeroSection2 from "./(root components)/components/HeroSection";
import BottomSection from "./(root components)/components/BottomSection";

export default function Home() {
  return (
    <>
      <div className="bg-white">
        <HeroSection2 />
        <div className="h-1 bg-linear-to-r from-[#FF9DBA] to-[#FFFFFF]"></div>
        <MainSection />
        <BottomSection />
      </div>
    </>
  );
}
