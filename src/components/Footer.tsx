const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-white text-xl font-bold mb-4">Mapas Mentais de Enfermagem</h3>
            <p className="max-w-md mb-6">
              O material de estudo mais completo e simplificado para estudantes e profissionais de enfermagem que buscam excelência e agilidade.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Aviso Legal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-2">
              <li>suporte@mapasenfermagem.com.br</li>
              <li>Segunda a Sexta, 09h às 18h</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>© {currentYear} Mapas Mentais de Enfermagem. Todos os direitos reservados.</p>
          <p className="mt-2 opacity-50">
            Este site não é afiliado ao Facebook ou a qualquer entidade do Facebook. Depois que você sair do Facebook, a responsabilidade não é deles e sim do nosso site.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
