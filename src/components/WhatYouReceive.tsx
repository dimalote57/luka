import { Check, FileText, Layout, Zap, Target, Mail, Smartphone, Clock } from "lucide-react";
import { motion } from "motion/react";

const WhatYouReceive = () => {
  const items = [
    {
      icon: <Layout className="w-6 h-6" />,
      title: "250 Mapas Mentais",
      description: "O maior acervo de mapas mentais de enfermagem do Brasil."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Conteúdo Simplificado",
      description: "Esqueça textos longos. Vá direto ao que realmente importa."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Ideal para Provas",
      description: "Focado nos temas que mais caem em concursos e residências."
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Estudos 3x mais Rápidos",
      description: "Reduza o tempo de estudo e aumente sua retenção."
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Acesso Imediato",
      description: "Receba o link de acesso no seu e-mail logo após a confirmação."
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Formato PDF",
      description: "Pronto para imprimir ou estudar no tablet, PC ou celular."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">O Que Você Vai Receber</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-50 transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouReceive;
