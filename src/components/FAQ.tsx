import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const FAQ = () => {
  const faqs = [
    {
      question: "Como recebo o material?",
      answer: "O acesso é imediato! Assim que o pagamento for confirmado, você receberá um e-mail com o link para download de todos os mapas e bônus."
    },
    {
      question: "É pagamento único?",
      answer: "Sim! Você paga apenas uma vez e tem acesso vitalício ao material, incluindo todas as atualizações futuras."
    },
    {
      question: "Funciona no celular?",
      answer: "Com certeza. Os mapas estão em formato PDF de alta qualidade, podendo ser visualizados em qualquer smartphone, tablet ou computador."
    },
    {
      question: "Tem garantia?",
      answer: "Sim, oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você não gostar do material, devolvemos 100% do seu dinheiro."
    },
    {
      question: "Para quem é indicado?",
      answer: "É indicado para estudantes de enfermagem de todos os semestres, técnicos em enfermagem e profissionais que estão se preparando para concursos ou residências."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-slate-600">Tire suas dúvidas sobre o material.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900">{faq.question}</span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 pt-0 text-slate-600 border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
