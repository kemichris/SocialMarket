interface ServiceCardProps {
  img: string;
  serviceName: string;
  price: number;
  availableCountries: number;
  available: number;
}

export function ServiceCard({
  img,
  serviceName,
  price,
  availableCountries,
  available,
}: ServiceCardProps) {
  return (
    <div className="border border-border rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 bg-card">
        <div className="flex items-start gap-3 mb-4">
            <img src={img} alt="service-image" className="w-11 h-11"/>
            <div>
                <h4 className="text-base font-medium">
                    {serviceName}
                </h4>
                <p className="text-sm text-green-light animate-pulse">in stock</p>
            </div>
        </div>
        <div className="flex justify-between items-end">
            <div>
                <p className="text-xs text-muted">FROM</p>
                <p className="text-lg font-bold">₦<span>{price}</span></p>
            </div>
            <div>
                <p className="text-xs text-muted tracking-wider"><span>{availableCountries} </span>COUNTRIES</p>
               <p className="text-xs text-muted font-medium tracking-wider"><span>{available} </span>Available</p>
            </div>
            
        </div>
    </div>
  )
}
