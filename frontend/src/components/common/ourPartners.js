import React from 'react';

const OurPartners = () => {
  const partners = [
    {
      id: 1,
      name: 'InAmigos Foundation NGO',
      description: 'Trusted partner committed to social impact and community development',
    },
    {
      id: 2,
      name: 'MS Consultants',
      description: 'Professional consulting services and strategic business solutions',
    },
    {
      id: 3,
      name: 'FK Tronics',
      description: 'Leading technology and electronics solutions provider',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Trusted Partners
          </h2>
          <p className="text-gray-600 text-lg">
            Collaborating with industry leaders to bring you the best service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-8 text-center"
            >
              <div className="mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {partner.name.charAt(0)}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {partner.name}
              </h3>
              <p className="text-gray-600 text-sm">
                {partner.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurPartners;
