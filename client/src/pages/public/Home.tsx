import { Hero } from "../../components/Home/Hero";
import HowItWorks from "../../components/Home/HowItWorks";
import { Services } from "../../components/Home/Services";
import { WhyUs } from "../../components/Home/WhyUs";
import { Developers } from "../../components/Home/Developers";
import { Faq } from "../../components/Home/Faq";
import { Payment } from "../../components/Home/Payment";


export function Home() {
    return (
        <>
            <title>Numly Virtual | Home</title>
            <Hero />
            <Services />
            <HowItWorks />
            <WhyUs />
            <Developers />
            <Faq />
            <Payment />
            
        </>
    )
}