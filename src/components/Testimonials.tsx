import { Star } from "lucide-react";
import { motion } from "motion/react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Ana Paula",
      role: "Estudante de Enfermagem",
      comment: "Material incrível! Consegui revisar muito mais rápido os conteúdos de anatomia e fisiologia. Valeu cada centavo.",
      stars: 5
    },
    {
      name: "Ricardo Santos",
      role: "Concurseiro",
      comment: "Os mapas são muito bem organizados. Estava perdido com tanta matéria, agora sinto que estou progredindo de verdade.",
      stars: 5
    },
    {
      name: "Juliana Mendes",
      role: "Técnica em Enfermagem",
      comment: "Uso no meu dia a dia para relembrar protocolos. O formato PDF é ótimo para ver no celular durante o intervalo.",
      stars: 5
    },
    {
      name: "Carla Oliveira",
      role: "Estudante 4º Semestre",
      comment: "Melhor investimento que fiz esse ano. Os bônus de UTI são excelentes e me ajudaram muito no estágio.",
      stars: 4
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">O Que Estão Dizendo</h2>
          <p className="text-slate-600">Milhares de estudantes já estão transformando seus estudos.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.stars ? "text-yellow-400 fill-yellow-400" : "text-slate-200"}`}
                  />
                ))}
              </div>
              <p className="text-slate-600 italic mb-6 flex-grow">"{review.comment}"</p>
              <div>
                <p className="font-bold text-slate-900">{review.name}</p>
                <p className="text-xs text-blue-600 font-medium">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
