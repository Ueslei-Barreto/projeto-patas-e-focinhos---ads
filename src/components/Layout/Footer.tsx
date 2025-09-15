import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary-foreground fill-current" />
              </div>
              <span className="font-poppins font-bold text-xl">
                Patas e Focinhos
              </span>
            </div>
            <p className="text-navy-foreground/80 mb-4 max-w-md">
              Resgatamos, cuidamos e encontramos lares amorosos. Nosso compromisso é com 
              a transparência, o bem-estar animal e a educação da comunidade para uma 
              convivência mais responsável.
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Jacarei, SP - Brasil</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:contato@patasefocinhos.org" className="text-sm hover:text-primary transition-colors">
                  analisedev@patasefocinhos.org
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="https://wa.me/5511999999999" className="text-sm hover:text-primary transition-colors">
                  (12) 99134-7469
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="text-sm text-navy-foreground/80 hover:text-primary transition-colors">
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link to="/adocao" className="text-sm text-navy-foreground/80 hover:text-primary transition-colors">
                  Animais para adoção
                </Link>
              </li>
              <li>
                <Link to="/como-ajudar" className="text-sm text-navy-foreground/80 hover:text-primary transition-colors">
                  Como ajudar
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-sm text-navy-foreground/80 hover:text-primary transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold mb-4">Conecte-se</h3>
            <div className="flex space-x-4 mb-6">
              <a 
                href="https://instagram.com" 
                className="w-10 h-10 bg-navy-foreground/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                aria-label="Siga no Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                className="w-10 h-10 bg-navy-foreground/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                aria-label="Siga no Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            
            <div className="text-sm text-navy-foreground/80">
              <p className="mb-2">🏆 Selo de Transparência</p>
              <p>📊 Relatórios de Impacto</p>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-navy-foreground/60">
            © {new Date().getFullYear()} Patas e Focinhos. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacidade" className="text-sm text-navy-foreground/60 hover:text-primary transition-colors">
              Privacidade
            </Link>
            <Link to="/termos" className="text-sm text-navy-foreground/60 hover:text-primary transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;