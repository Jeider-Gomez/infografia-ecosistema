import React from 'react';
import EcosystemCard from './EcosystemCard';

const ecosystemsData = [
  {
    title: 'Ecosistemas Terrestres',
    icon: '🏔️',
    description: 'Se desarrollan sobre la superficie terrestre. La disponibilidad de agua, temperatura y tipo de suelo determinan la flora y fauna que habitan en ellos.',
    examples: [
      'Bosques tropicales y templados',
      'Desiertos áridos y semiáridos',
      'Praderas y sabanas',
      'Tundras y taiga',
      'Montañas y páramos',
    ],
    characteristics: [
      { text: '<strong>🌡️ Clima:</strong> Varía según la región' },
      { text: '<strong>🌱 Flora:</strong> Árboles, arbustos, hierbas' },
      { text: '<strong>🦁 Fauna:</strong> Mamíferos, aves, reptiles, insectos' },
    ],
    theme: {
      gradient: 'from-amber-400 to-orange-800',
      borderColor: 'border-orange-800',
      exampleIcon: '🌿',
    },
  },
  {
    title: 'Ecosistemas Acuáticos',
    icon: '🐠',
    description: 'Se encuentran en cuerpos de agua, ya sea dulce o salada. La profundidad, salinidad y temperatura del agua son factores determinantes para la vida acuática.',
    examples: [
      'Océanos y mares',
      'Ríos y arroyos',
      'Lagos y lagunas',
      'Arrecifes de coral',
      'Aguas subterráneas',
    ],
    characteristics: [
      { text: '<strong>💧 Agua:</strong> Dulce o salada' },
      { text: '<strong>🌊 Flora:</strong> Algas, fitoplancton, plantas acuáticas' },
      { text: '<strong>🐟 Fauna:</strong> Peces, mamíferos marinos, crustáceos' },
    ],
    theme: {
      gradient: 'from-sky-400 to-blue-700',
      borderColor: 'border-blue-700',
      exampleIcon: '💧',
    },
  },
  {
    title: 'Ecosistemas Mixtos',
    icon: '🦆',
    description: 'Combinan características terrestres y acuáticas, creando zonas de transición únicas. Son áreas de gran biodiversidad y actúan como filtros naturales del agua.',
    examples: [
      'Humedales y pantanos',
      'Manglares costeros',
      'Estuarios y deltas',
      'Marismas y ciénagas',
      'Zonas litorales',
    ],
    characteristics: [
      { text: '<strong>🌿 Entorno:</strong> Tierra y agua combinados' },
      { text: '<strong>🌾 Flora:</strong> Vegetación acuática y terrestre' },
      { text: '<strong>🐸 Fauna:</strong> Anfibios, aves acuáticas, peces' },
    ],
    theme: {
      gradient: 'from-green-400 to-emerald-700',
      borderColor: 'border-emerald-700',
      exampleIcon: '🌊',
    },
  },
];


const EcosystemsSection: React.FC = () => {
  return (
    <section className="p-8 sm:p-12">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-10 relative pb-4">
        Tipos de Ecosistemas
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-full"></span>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        {ecosystemsData.map((eco) => (
          <EcosystemCard
            key={eco.title}
            title={eco.title}
            icon={eco.icon}
            description={eco.description}
            examples={eco.examples}
            characteristics={eco.characteristics}
            theme={eco.theme}
          />
        ))}
      </div>
    </section>
  );
};

export default EcosystemsSection;
