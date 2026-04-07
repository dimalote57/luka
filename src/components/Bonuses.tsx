import { Gift, Plus } from "lucide-react";
import { motion } from "motion/react";

const Bonuses = () => {
  const bonuses = [
    {
      id: 1,
      title: "50 Mapas Mentais Extras",
      description: "Um pacote adicional com temas avançados de UTI e Emergência.",
      value: "R$ 47,00",
      isFree: true
    },
    {
      id: 2,
      title: "Checklist de Estudos",
      description: "Um guia passo a passo para organizar sua rotina de estudos.",
      value: "R$ 27,00",
      isFree: true
    },
    {
      id: 3,
      title: "Guia de Revisão Rápida",
      description: "Dicas práticas para revisar conteúdos complexos em tempo recorde.",
      value: "R$ 37,00",
      isFree: true
    }
  ];

  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 mb-4 text-sm font-bold text-blue-600 bg-blue-100 rounded-full">
            PRESENTES PARA VOCÊ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Bônus Exclusivos e Gratuitos</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bonuses.map((bonus, index) => (
            <motion.div
              key={bonus.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 bg-white rounded-3xl border border-blue-100 shadow-lg shadow-blue-100/50 overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 rounded-bl-2xl text-xs font-bold">
                GRÁTIS
              </div>
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                <Gift className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Bônus {bonus.id}: {bonus.title}</h3>
              <p className="text-slate-600 mb-6">{bonus.description}</p>
              <div className="pt-6 border-t border-slate-100">
                <span className="text-sm text-slate-400 line-through mr-2">Valor: {bonus.value}</span>
                <span className="text-lg font-bold text-green-600">R$ 0,00</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bonuses;
