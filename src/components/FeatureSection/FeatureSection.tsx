import { FirstSection } from "./FirstSection"
import { SecondSection } from "./SecondSection"
import { ThirdSection } from "./ThirdSection"


export const FeatureSection = () => {
  return (
    <div className="max-w-[1080px] w-full mb-16 border border-gallery">
        <FirstSection />
        <SecondSection/>
        <ThirdSection />
    </div>
  )
}
