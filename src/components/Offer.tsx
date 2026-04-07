import { ShoppingCart, ShieldCheck, Timer } from "lucide-react";
import { motion } from "motion/react";

const Offer = () => {
  return (
    <section id="oferta" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-200 flex flex-col md:flex-row">
          <div className="flex-1 p-8 md:p-12 text-white">
            <div className="flex items-center gap-2 text-blue-400 mb-6">
              <Timer className="w-5 h-5 animate-pulse" />
              <span className="text-sm font-bold uppercase tracking-wider">Oferta por tempo limitado</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Aproveite o Preço Promocional</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px]">✓</div>
                <span>250 Mapas Mentais de Enfermagem</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px]">✓</div>
                <span>3 Bônus Exclusivos Inclusos</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px]">✓</div>
                <span>Acesso Vitalício e Imediato</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <span>Pagamento 100% Seguro e Garantido</span>
            </div>
          </div>

          <div className="w-full md:w-[400px] bg-blue-600 p-8 md:p-12 flex flex-col justify-center items-center text-center text-white">
            <span className="text-lg text-blue-100 line-through mb-2">De R$ 97,00</span>
            <div className="flex items-start mb-2">
              <span className="text-2xl font-bold mt-2 mr-1">R$</span>
              <span className="text-7xl font-black">9,99</span>
            </div>
            <p className="text-blue-100 mb-8 font-medium">Pagamento Único</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-5 bg-white text-blue-600 rounded-2xl font-black text-xl shadow-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-3"
            >
              <ShoppingCart className="w-6 h-6" />
              Quero Acessar Agora
            </motion.button>
            
            <p className="mt-6 text-xs text-blue-100 opacity-80">
              *Você será redirecionado para nossa página de pagamento seguro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;
