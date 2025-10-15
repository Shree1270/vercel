import { FifthSection } from "./FifthSection"
import { FirstSection } from "./FirstSection"
import { FourthSection } from "./FourthSection"
import { SecondSection } from "./SecondSection"
import { ThirdSection } from "./ThirdSection"


export const FeatureSection = () => {
  return (
    <div className="max-w-[1080px] w-full mb-16 border border-gallery">
        <FirstSection />
        <SecondSection/>
        <ThirdSection />
        <FourthSection />
        <FifthSection />
    </div>
  )
}
