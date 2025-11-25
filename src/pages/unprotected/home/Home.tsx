import SiteHeader from "@/components/landingpage/SiteHeader"
import Hero from "@/components/landingpage/Hero"
import WhyDifferent from "@/components/landingpage/WhyDifferent"
// import ReadyToJoin from "@/components/landingpage/ReadyToJoin"
import Courses from "@/components/landingpage/Courses"
// import WaitList from "@/components/landingpage/WaitList"
import Journey from "@/components/landingpage/Journey"
import SiteFooter from "@/components/landingpage/SiteFooter"


function Home() {
    return (
        <main>
            <SiteHeader />
            <Hero />
            <WhyDifferent />
            {/* <ReadyToJoin /> */}
            <Courses />
            {/* <WaitList /> */}
            <Journey />

            <SiteFooter />


        </main>
    )
}

export default Home