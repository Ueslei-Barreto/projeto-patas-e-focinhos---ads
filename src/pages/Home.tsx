import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout/Layout";
import AnimalCard from "@/components/Animals/AnimalCard";
import { getFeaturedAnimals } from "@/data/mockAnimals";
import { Heart, Shield, Home, Users, Star, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-dog.jpg";

const HomePage = () => {
  const featuredAnimals = getFeaturedAnimals();

  const steps = [
    {
      icon: Heart,
      title: "Resgatamos",
      description: "Encontramos animais em situação de rua e os trazemos para um ambiente seguro."
    },
    {
      icon: Shield,
      title: "Cuidamos",
      description: "Oferecemos cuidados veterinários completos, alimentação adequada e muito carinho."
    },
    {
      icon: Home,
      title: "Conectamos",
      description: "Encontramos famílias amorosas prontas para dar um lar definitivo aos nossos pets."
    }
  ];

  const stats = [
    { number: "1,200+", label: "Animais resgatados" },
    { number: "950+", label: "Adoções realizadas" },
    { number: "150+", label: "Voluntários ativos" },
    { number: "2,500+", label: "Procedimentos veterinários" }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      city: "São Paulo, SP",
      text: "Adotamos a Luna através da Patas e Focinhos e foi a melhor decisão da nossa vida. Ela trouxe tanta alegria para nossa família!",
      rating: 5
    },
    {
      name: "João Santos",
      city: "Santos, SP",
      text: "O Thor se adaptou perfeitamente em casa. A equipe nos deu todo o suporte necessário para uma adoção responsável.",
      rating: 5
    },
    {
      name: "Ana Costa",
      city: "Campinas, SP",
      text: "Organização séria e transparente. Sabemos que nosso dinheiro está sendo bem usado para ajudar os animais.",
      rating: 5
    }
  ];

  return (
    <Layout
      title="Patas e Focinhos - Adote amor, mude uma vida"
      description="Resgatamos, cuidamos e encontramos lares amorosos para animais em situação de rua. Adote um pet e transforme duas vidas: a sua e a dele."
      keywords="adoção de animais, resgate, cães, gatos, ONG, São Paulo, adoção responsável"
    >
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Cão resgatado sendo carinhosamente acariciado"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-hero-overlay"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-poppins font-bold text-4xl md:text-6xl lg:text-7xl mb-6 animate-fade-in">
            Adote amor, <br />
            <span className="text-primary">mude uma vida</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-slide-up">
            Resgatamos animais em situação de rua, cuidamos com carinho e os conectamos 
            com famílias prontas para amar incondicionalmente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Button asChild className="btn-hero">
              <Link to="/adocao">
                Quero Adotar
                <Heart className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-navy text-lg px-8 py-4">
              <Link to="/como-ajudar">
                Quero Doar
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Como funcionamos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nossa missão é simples: transformar vidas através do amor incondicional que apenas um pet pode oferecer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-blue-light rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                  <step.icon className="w-10 h-10 text-blue-medium" />
                </div>
                <h3 className="font-poppins font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Encontre seu novo amigo
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conheça alguns dos nossos pets disponíveis para adoção. Cada um tem uma história única e está esperando por uma família amorosa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredAnimals.map((animal) => (
              <AnimalCard key={animal.id} animal={animal} featured />
            ))}
          </div>

          <div className="text-center">
            <Button asChild className="btn-primary">
              <Link to="/adocao">
                Ver todos os animais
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
              Nosso impacto em números
            </h2>
            <p className="text-lg text-navy-foreground/80 max-w-2xl mx-auto">
              Cada número representa uma vida transformada, uma família completa e um futuro mais esperançoso.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-navy-foreground/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Histórias de amor
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Veja o que as famílias que adotaram através da nossa ONG têm a dizer sobre essa experiência transformadora.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-gentle">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.city}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 section-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
            Pronto para encontrar seu novo amigo?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Navegue por nossos animais disponíveis e encontre aquele que vai completar sua família. 
            A adoção é um ato de amor que transforma vidas.
          </p>
          <Button asChild className="btn-hero">
            <Link to="/adocao">
              Ver animais disponíveis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;