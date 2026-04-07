import { CheckCircle, Download, Clock, BookOpen, GraduationCap, FileText } from "lucide-react";
import { motion } from "motion/react";

const Hero = () => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white pb-16 lg:pb-24">
      {/* Top Ribbon */}
      <div className="bg-blue-600 text-white py-2.5 text-center text-xs md:text-sm font-black uppercase tracking-widest px-4">
        OFERTA VÁLIDA SOMENTE ESTA SEMANA ({currentDate})
      </div>
      
      <div className="container mx-auto px-4 relative z-10 mt-12 lg:mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-100 rounded-full">
              Material Exclusivo para Enfermagem
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Domine Enfermagem com <span className="text-blue-600">250 Mapas Mentais</span> Prontos e Simplificados
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Acelere sua memorização e economize centenas de horas de estudo com o material mais completo e organizado do mercado.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a
              href="#oferta"
              className="w-full sm:w-auto px-8 py-4 text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1"
            >
              Quero Acessar Agora
            </a>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Acesso imediato via E-mail</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-slate-200">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Download className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Download PDF</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Estudo Rápido</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Conteúdo Organizado</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">Foco em Concursos</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
    </section>
  );
};

export default Hero;
