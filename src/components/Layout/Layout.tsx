import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Helmet } from "react-helmet-async";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
}

const Layout = ({ 
  children, 
  title = "Patas e Focinhos - Resgate, Cuidado e Adoção de Animais",
  description = "ONG dedicada ao resgate, cuidado e adoção responsável de animais em situação de rua. Encontre seu novo companheiro e transforme vidas.",
  keywords = "adoção de animais, resgate de cães, resgate de gatos, ONG animais, São Paulo, cuidado animal, animais para adoção",
  image = "/hero-og.jpg"
}: LayoutProps) => {
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content="Patas e Focinhos" />
        
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={image} />
        <meta property="og:site_name" content="Patas e Focinhos" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={window.location.href} />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NGO",
            "name": "Patas e Focinhos",
            "description": description,
            "url": "https://patasefocinhos.org",
            "logo": "https://patasefocinhos.org/logo.png",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "São Paulo",
              "addressRegion": "SP",
              "addressCountry": "BR"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+55-13-99134-7469",
              "contactType": "customer service",
              "email": "analisedev@patasefocinhos.org"
            },
            "sameAs": [
              "https://instagram.com",
              "https://facebook.com"
            ]
          })}
        </script>
      </Helmet>
      
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main-content" className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Layout;