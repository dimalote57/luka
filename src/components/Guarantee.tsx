import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const Guarantee = () => {
  return (
    <section className="py-20 bg-blue-600 text-white overflow-hidden relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full flex items-center justify-center border-4 border-white/20 backdrop-blur-md">
                <div className="text-center">
                  <span className="block text-5xl md:text-7xl font-black">7</span>
                  <span className="block text-sm md:text-xl font-bold uppercase">Dias de</span>
                  <span className="block text-sm md:text-xl font-bold uppercase">Garantia</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-slate-900 p-3 rounded-full shadow-lg">
                <ShieldCheck className="w-8 h-8 md:w-12 md:h-12" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Risco Zero para Você!</h2>
            <p className="text-xl text-blue-50 leading-relaxed mb-8">
              Temos tanta confiança na qualidade do nosso material que oferecemos uma garantia incondicional de 7 dias. 
              Se você não gostar dos mapas ou achar que eles não são para você, basta nos enviar um e-mail e devolveremos 
              100% do seu investimento. Sem perguntas, sem burocracia.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Sua satisfação é nossa prioridade número #1
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
};

export default Guarantee;
