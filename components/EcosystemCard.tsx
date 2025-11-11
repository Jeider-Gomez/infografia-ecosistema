import React from 'react';

interface CardProps {
  title: string;
  icon: string;
  description: string;
  examples: string[];
  characteristics: { text: string }[];
  theme: {
    gradient: string;
    borderColor: string;
    exampleIcon: string;
  };
}

const EcosystemCard: React.FC<CardProps> = ({ title, icon, description, examples, characteristics, theme }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col">
      <div className={`h-40 flex items-center justify-center text-7xl p-5 bg-gradient-to-br ${theme.gradient}`}>
        {icon}
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed text-base mb-4">{description}</p>
        
        <div className="bg-gray-50 p-4 rounded-lg mt-auto">
          <h4 className="font-bold text-gray-700 text-lg mb-2 flex items-center gap-2">
            📍 Ejemplos:
          </h4>
          <ul className="list-none p-0">
            {examples.map((example, index) => (
              <li key={index} className="py-1 text-gray-600 flex items-center gap-2.5">
                <span className="text-xl">{theme.exampleIcon}</span>
                {example}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-2.5 mt-4">
          {characteristics.map((char, index) => (
            <div key={index} className={`bg-white p-3 rounded-lg border-l-4 ${theme.borderColor}`}>
              <p className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: char.text }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EcosystemCard;
