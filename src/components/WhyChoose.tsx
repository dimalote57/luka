import { Clock, Zap, Brain, RotateCcw, Users, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const WhyChoose = () => {
  const differentials = [
    {
      icon: <Clock className="w-8 h-8 text-blue-600" />,
      title: "Economiza horas de estudo",
      text: "Pare de perder tempo tentando resumir livros gigantescos."
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Conteúdo direto ao ponto",
      text: "Sem enrolação. Apenas o que é cobrado nas provas."
    },
    {
      icon: <Brain className="w-8 h-8 text-blue-600" />,
      title: "Fácil memorização",
      text: "A estrutura visual ajuda o cérebro a fixar o conteúdo."
    },
    {
      icon: <RotateCcw className="w-8 h-8 text-blue-600" />,
      title: "Ideal para revisão rápida",
      text: "Revise toda a matéria em poucos minutos antes da prova."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Criado para estudantes",
      text: "Linguagem acessível e didática pensada em você."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      title: "Material profissional",
      text: "Design limpo e organizado para não cansar sua vista."
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Por Que Escolher Este Material?</h2>
          <p className="text-slate-400 text-lg">
            Desenvolvemos o método visual perfeito para quem não tem tempo a perder e precisa de resultados reais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="mb-6 p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
