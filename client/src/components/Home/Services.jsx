import { Link } from "react-router-dom";
import { ServiceCard } from "./ServiceCard";
export function Services() {
    const services = [
        {
            id: 1,
            img: "/services/whatsapp.png",
            serviceName: "WhatsApp",
            price: 250,
            availableCountries: 45,
            available: 1250,
        },
        {
            id: 2,
            img: "/services/telegram.png",
            serviceName: "Telegram",
            price: 180,
            availableCountries: 38,
            available: 890,
        },
        {
            id: 3,
            img: "/services/google.png",
            serviceName: "Google",
            price: 200,
            availableCountries: 52,
            available: 2100,
        },
        {
            id: 4,
            img: "/services/facebook.png",
            serviceName: "Facebook",
            price: 150,
            availableCountries: 41,
            available: 760,
        },
        {
            id: 5,
            img: "/services/instagram.png",
            serviceName: "Instagram",
            price: 220,
            availableCountries: 35,
            available: 540,
        },
        {
            id: 6,
            img: "/services/tiktok.png",
            serviceName: "TikTok",
            price: 190,
            availableCountries: 29,
            available: 680,
        },
        {
            id: 7,
            img: "/services/microsoft.png",
            serviceName: "Microsoft",
            price: 280,
            availableCountries: 32,
            available: 420,
        },
        {
            id: 8,
            img: "/services/snapchat.png",
            serviceName: "Snapchat",
            price: 170,
            availableCountries: 24,
            available: 350,
        },
    ];
    return (<section className="px-8 md:px-18 mt-16 pb-16">
      <p className="uppercase text-sm font-bold text-green">Services</p>
      <h2 className="font-semibold my-2">Everything you need in one place</h2>
      <p className="text-muted">
        Find a service, choose a country, and receive messages in one secure
        workspace.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8 mb-4">
        {services.map((service) => (<ServiceCard key={service.id} img={service.img} serviceName={service.serviceName} price={service.price} availableCountries={service.availableCountries} available={service.available}/>))}
      </div>
      <div className="flex justify-end">
        <Link to='/catalog' className="text-green text-sm font-medium hover:scale-[.9] transition-all duration-300 ">Full Catalog <span className="ml-1.75">→</span></Link>
      
      </div>
     
    </section>);
}
