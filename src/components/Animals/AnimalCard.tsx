import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin } from "lucide-react";

export interface Animal {
  id: string;
  nome: string;
  especie: "cachorro" | "gato";
  sexo: "macho" | "femea";
  porte: "pequeno" | "medio" | "grande";
  idade_aproximada: string;
  peso_estimado?: string;
  castrado: boolean;
  vacinado: "em_dia" | "parcial" | "nao";
  vermifugado: boolean;
  temperamento: string[];
  sociavel_com: string[];
  necessidades_especiais?: string;
  historia: string;
  fotos: string[];
  status: "disponivel" | "em_adocao" | "adotado";
  data_resgate: string;
  local_resgate: string;
  exibir_em_destaque: boolean;
  slug: string;
  cor?:string;

}

interface AnimalCardProps {
  animal: Animal;
  featured?: boolean;
}

const AnimalCard = ({ animal, featured = false }: AnimalCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "disponivel":
        return "tag-success";
      case "em_adocao":
        return "tag-warning";
      default:
        return "tag";
    }
  };

  const getVaccinationStatus = (vacinado: string) => {
    switch (vacinado) {
      case "em_dia":
        return "Vacinas em dia";
      case "parcial":
        return "Vacinas parciais";
      default:
        return "Sem vacinas";
    }
  };

  return (
    <div className={`card-animal ${featured ? 'animate-scale-in' : ''}`}>

      <div className="relative aspect-square overflow-hidden">
        <img
          src={animal.fotos[0]}
          alt={`${animal.nome}, ${animal.especie} ${animal.sexo} para adoção`}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        

        <div className="absolute top-3 left-3">
          <Badge className={getStatusColor(animal.status)}>
            {animal.status === "disponivel" ? "Disponível" : 
             animal.status === "em_adocao" ? "Em adoção" : "Adotado"}
          </Badge>
        </div>

        <button 
          className="absolute top-3 right-3 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center hover:bg-background transition-colors"
          aria-label={`Favoritar ${animal.nome}`}
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-poppins font-semibold text-lg mb-2">{animal.nome}</h3>
        
        <div className="flex items-center text-muted-foreground text-sm mb-3 space-x-4">
          <span className="capitalize">{animal.especie}</span>
          <span>•</span>
          <span className="capitalize">{animal.porte}</span>
          <span>•</span>
          <span>{animal.idade_aproximada}</span>
        </div>

        <div className="flex items-center text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{animal.local_resgate}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {animal.castrado && (
            <Badge variant="secondary" className="text-xs">
              Castrado
            </Badge>
          )}
          <Badge variant="secondary" className="text-xs">
            {getVaccinationStatus(animal.vacinado)}
          </Badge>
          {animal.temperamento.slice(0, 2).map((trait) => (
            <Badge key={trait} variant="outline" className="text-xs">
              {trait}
            </Badge>
          ))}
        </div>

    
        <div className="flex gap-2">
          <Button asChild className="btn-primary flex-1">
            <Link to={`/adocao/${animal.slug}`}>
              Ver detalhes
            </Link>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.open(`https://wa.me/5512991347469?text=Olá! Tenho interesse em adotar o(a) ${animal.nome}.`, '_blank')}
            className="px-3"
            aria-label={`Entrar em contato sobre ${animal.nome} via WhatsApp`}
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnimalCard;