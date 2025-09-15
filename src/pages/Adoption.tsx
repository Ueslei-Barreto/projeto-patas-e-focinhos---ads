import { useState, useMemo } from "react";
import Layout from "@/components/Layout/Layout";
import AnimalCard from "@/components/Animals/AnimalCard";
import AnimalFilters, { FilterState } from "@/components/Animals/AnimalFilters";
import { mockAnimals } from "@/data/mockAnimals";
import { Button } from "@/components/ui/button";
import { Heart, PawPrint } from "lucide-react";

const AdoptionPage = () => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    especie: '',
    sexo: '',
    porte: '',
    idade: '',
    temperamento: '',
    castrado: '',
    vacinado: ''
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const filteredAnimals = useMemo(() => {
    return mockAnimals.filter(animal => {
      if (animal.status !== 'disponivel') return false;

      if (filters.search && !animal.nome.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }

      if (filters.especie && animal.especie !== filters.especie) {
        return false;
      }

      if (filters.sexo && animal.sexo !== filters.sexo) {
        return false;
      }

      if (filters.porte && animal.porte !== filters.porte) {
        return false;
      }

      if (filters.idade) {
        const age = animal.idade_aproximada.toLowerCase();
        if (filters.idade === 'filhote' && !age.includes('meses') && !age.includes('1 ano')) {
          return false;
        }
        if (filters.idade === 'adulto' && (age.includes('meses') || age.includes('6 anos') || age.includes('7 anos'))) {
          return false;
        }
        if (filters.idade === 'senior' && !age.includes('6 anos') && !age.includes('7 anos') && !age.includes('8 anos')) {
          return false;
        }
      }

      if (filters.temperamento && !animal.temperamento.includes(filters.temperamento)) {
        return false;
      }

      if (filters.castrado === 'sim' && !animal.castrado) {
        return false;
      }
      if (filters.castrado === 'nao' && animal.castrado) {
        return false;
      }

      if (filters.vacinado && animal.vacinado !== filters.vacinado) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredAnimals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAnimals = filteredAnimals.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1); 
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      especie: '',
      sexo: '',
      porte: '',
      idade: '',
      temperamento: '',
      castrado: '',
      vacinado: ''
    });
    setCurrentPage(1);
  };

  return (
    <Layout
      title="Adoção de Animais - Patas e Focinhos"
      description="Encontre seu novo companheiro! Navegue por nossos cães e gatos disponíveis para adoção. Todos os animais são castrados, vacinados e prontos para encontrar um lar amoroso."
      keywords="adoção de cães, adoção de gatos, animais para adoção, São Paulo, pets para adoção, cães resgatados, gatos resgatados"
    >
      <section className="bg-blue-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-navy mb-4">
            Animais para Adoção
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encontre seu novo melhor amigo! Todos os nossos pets são castrados, vacinados 
            e estão prontos para dar e receber muito amor.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredAnimals.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-blue-light rounded-full flex items-center justify-center mx-auto mb-6">
                <PawPrint className="w-12 h-12 text-blue-medium" />
              </div>
              <h3 className="font-poppins font-semibold text-xl mb-3">
                Nenhum animal encontrado
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Não encontramos animais que correspondam aos filtros selecionados. 
                Tente ajustar os filtros ou limpar a busca.
              </p>
              <Button onClick={handleClearFilters} className="btn-primary">
                Limpar filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {paginatedAnimals.map((animal) => (
                  <AnimalCard key={animal.id} animal={animal} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    Anterior
                  </Button>
                  
                  <div className="flex space-x-1">
                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1;
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={currentPage === page ? "btn-primary" : ""}
                        >
                          {page}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Próxima
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <section className="py-16 bg-blue-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-poppins font-semibold text-2xl md:text-3xl text-navy mb-4">
            Não encontrou o pet ideal?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Entre em contato conosco! Novos animais chegam constantemente e podemos 
            te avisar quando encontrarmos o companheiro perfeito para você.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Gostaria de saber sobre animais disponíveis para adoção.', '_blank')}
              className="btn-primary"
            >
              <Heart className="mr-2 w-5 h-5" />
              Falar no WhatsApp
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:contato@patasefocinhos.org">
                Enviar e-mail
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdoptionPage;