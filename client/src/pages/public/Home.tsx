import { Hero } from "../../components/Home/Hero";
import HowItWorks from "../../components/Home/HowItWorks";
import { Services } from "../../components/Home/Services";



export function Home() {
    return (
        <>
            <title>Numly Virtual | Home</title>
            <Hero />
            <Services />
            <HowItWorks />
            
        </>
    )
}