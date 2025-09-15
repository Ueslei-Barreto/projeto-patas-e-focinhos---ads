import Layout from "@/components/Layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Target, Shield, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: "Amor incondicional",
      description: "Acreditamos que todo animal merece amor, cuidado e uma segunda chance de ser feliz."
    },
    {
      icon: Shield,
      title: "Transparência",
      description: "Mantemos total transparência em nossas ações, gastos e resultados para nossa comunidade."
    },
    {
      icon: Users,
      title: "Comunidade",
      description: "Trabalhamos junto à comunidade para educar sobre guarda responsável e bem-estar animal."
    },
    {
      icon: Target,
      title: "Resultado",
      description: "Focamos em resultados concretos: animais salvos, famílias formadas e vidas transformadas."
    }
  ];

  const team = [
    {
      name: "Dra. Ana Silva",
      role: "Fundadora e Veterinária",
      description: "Veterinária há 15 anos, dedica sua vida ao cuidado e bem-estar dos animais resgatados."
    },
    {
      name: "Carlos Santos",
      role: "Coordenador de Resgates",
      description: "Responsável pela coordenação dos resgates e cuidados iniciais dos animais encontrados."
    },
    {
      name: "Maria Oliveira",
      role: "Coordenadora de Adoções",
      description: "Cuida do processo de adoção responsável, garantindo o melhor match entre pets e famílias."
    },
    {
      name: "João Costa",
      role: "Gerente Administrativo",
      description: "Responsável pela gestão administrativa e transparência financeira da organização."
    }
  ];

  const partners = [
    "Clínica Veterinária PetCare",
    "Hospital Veterinário Animal Mais",
    "Pet Shop Mundo Animal",
    "Clínica Dr. Bichos",
    "Farmácia Veterinária VetMed",
    "ONG Proteção Animal SP"
  ];

  return (
    <Layout
      title="Sobre Nós - Patas e Focinhos"
      description="Conheça a história da Patas e Focinhos, nossa equipe dedicada e nossa missão de resgatar, cuidar e encontrar lares amorosos para animais em situação de rua."
      keywords="sobre patas e focinhos, história da ONG, equipe, missão, valores, resgate animal, São Paulo"
    >
      <section className="bg-blue-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-navy mb-4">
            Nossa História
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça a jornada da Patas e Focinhos e como transformamos amor em ação 
            para criar um mundo melhor para os animais.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="font-poppins font-bold text-3xl text-navy mb-6">
                  Como tudo começou
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A Patas e Focinhos nasceu em 2018 do desejo de transformar a realidade 
                    de animais em situação de rua. Nossa fundadora, Dra. Ana Silva, uma 
                    veterinária apaixonada por animais, decidiu criar um refúgio após 
                    presenciar o sofrimento de inúmeros pets abandonados.
                  </p>
                  <p>
                    O que começou como um projeto pessoal em sua própria casa, rapidamente 
                    se transformou em uma organização estruturada com voluntários dedicados 
                    de toda a região metropolitana de São Paulo.
                  </p>
                  <p>
                    Hoje, somos mais de 150 voluntários trabalhando incansavelmente para 
                    resgatar, reabilitar e encontrar lares amorosos para centenas de animais 
                    todos os anos.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="bg-blue-light rounded-2xl p-8 text-center">
                  <div className="text-6xl mb-4">🏠</div>
                  <h3 className="font-poppins font-semibold text-xl mb-2">2018</h3>
                  <p className="text-muted-foreground">
                    Fundação da Patas e Focinhos
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="card-gentle text-center">
                <CardContent className="p-8">
                  <Target className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-xl mb-3">Missão</h3>
                  <p className="text-muted-foreground">
                    Resgatar animais em situação de vulnerabilidade, oferecer cuidados 
                    veterinários completos e encontrar lares amorosos através de adoções responsáveis.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gentle text-center">
                <CardContent className="p-8">
                  <Heart className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-xl mb-3">Visão</h3>
                  <p className="text-muted-foreground">
                    Um mundo onde todo animal tenha direito a uma vida digna, com amor, 
                    cuidado e uma família que o valorize.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gentle text-center">
                <CardContent className="p-8">
                  <Award className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-xl mb-3">Valores</h3>
                  <p className="text-muted-foreground">
                    Transparência, responsabilidade, amor pelos animais e compromisso 
                    com a educação sobre guarda responsável.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 section-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Nossos Valores
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Os princípios que guiam cada decisão e ação da nossa organização.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="flex space-x-4 p-6">
                <div className="w-12 h-12 bg-blue-medium rounded-lg flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-6 h-6 text-blue-medium-foreground" />
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Nossa Equipe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Pessoas dedicadas que fazem a diferença na vida dos animais todos os dias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="card-gentle text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-blue-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-blue-medium" />
                  </div>
                  <h3 className="font-poppins font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-blue-medium font-medium text-sm mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild className="btn-primary">
              <Link to="/como-ajudar#voluntario">
                Seja voluntário
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy text-navy-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-4">
              Nossos Parceiros
            </h2>
            <p className="text-lg text-navy-foreground/80 max-w-2xl mx-auto">
              Organizações que compartilham nossa missão e nos ajudam a fazer a diferença.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="bg-navy-foreground/10 rounded-lg p-4 text-center">
                <p className="text-sm font-medium">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
            Faça parte da nossa história
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Conheça nossos animais disponíveis para adoção e ajude a escrever 
            mais histórias de amor e transformação.
          </p>
          <Button asChild className="btn-hero">
            <Link to="/adocao">
              Conhecer nossos animais
              <Heart className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;