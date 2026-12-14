import React from 'react';

interface ClientLogoItem {
  name: string;
  src: string;
}

const CLIENT_LOGOS: ClientLogoItem[] = [
  { name: 'ADNOC', src: '/images/clients/adnoc.png' },
  { name: 'ENOC', src: '/images/clients/enoc.png' },
  { name: 'Emarat', src: '/images/clients/emarat.png' },
  { name: 'DP World', src: '/images/clients/dp-world.png' },
  { name: 'EMAAR', src: '/images/clients/emaar.avif' },
  { name: 'Halliburton', src: '/images/clients/halliburton.png' },
  { name: 'M-I SWACO', src: '/images/clients/mi-swaco.png' },
  { name: 'Metito', src: '/images/clients/metito.png' },
  { name: 'ARENCO', src: '/images/clients/arenco.jpg' },
  { name: 'DRECO', src: '/images/clients/dreco.webp' },
  { name: 'Al Wasl Al Jadeed Consultants (AWAJ)', src: '/images/clients/awaj.png' },
  { name: 'LW Design', src: '/images/clients/lw.png' },
];

export default function ClientLogos() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      {CLIENT_LOGOS.map((client) => (
        <div
          key={client.name}
          title={client.name}
          className="bg-white border border-[#B9C2D3]/70 hover:border-[#001F5B] hover:shadow-md rounded-sm h-24 sm:h-28 px-6 py-4 flex items-center justify-center transition-all duration-200"
        >
          <img
            src={client.src}
            alt={client.name}
            className="max-h-16 sm:max-h-20 max-w-full w-auto h-auto object-contain mix-blend-multiply"
          />
        </div>
      ))}
    </div>
  );
}
