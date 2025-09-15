import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, X } from "lucide-react";

export interface FilterState {
  search: string;
  especie: string;
  sexo: string;
  porte: string;
  idade: string;
  temperamento: string;
  castrado: string;
  vacinado: string;
}

interface AnimalFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  onClearFilters: () => void;
  resultCount?: number;
}

const AnimalFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  resultCount 
}: AnimalFiltersProps) => {
  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="bg-background border border-border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-poppins font-semibold text-lg">Filtrar animais</h2>
        {hasActiveFilters && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={onClearFilters}
            className="text-sm"
          >
            <X className="w-4 h-4 mr-2" />
            Limpar filtros
          </Button>
        )}
      </div>

      <div className="mb-6">
        <Label htmlFor="search" className="text-sm font-medium mb-2 block">
          Buscar por nome
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            id="search"
            type="text"
            placeholder="Digite o nome do animal..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            className="pl-10"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Label htmlFor="especie" className="text-sm font-medium mb-2 block">
            Espécie
          </Label>
          <Select value={filters.especie || 'all'} onValueChange={(value) => onFilterChange('especie', value === 'all' ? '' : value)}>
            <SelectTrigger id="especie">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="cachorro">Cachorro</SelectItem>
              <SelectItem value="gato">Gato</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="sexo" className="text-sm font-medium mb-2 block">
            Sexo
          </Label>
          <Select value={filters.sexo || 'all'} onValueChange={(value) => onFilterChange('sexo', value === 'all' ? '' : value)}>
            <SelectTrigger id="sexo">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="macho">Macho</SelectItem>
              <SelectItem value="femea">Fêmea</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="porte" className="text-sm font-medium mb-2 block">
            Porte
          </Label>
          <Select value={filters.porte || 'all'} onValueChange={(value) => onFilterChange('porte', value === 'all' ? '' : value)}>
            <SelectTrigger id="porte">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="pequeno">Pequeno</SelectItem>
              <SelectItem value="medio">Médio</SelectItem>
              <SelectItem value="grande">Grande</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="idade" className="text-sm font-medium mb-2 block">
            Idade
          </Label>
          <Select value={filters.idade || 'all'} onValueChange={(value) => onFilterChange('idade', value === 'all' ? '' : value)}>
            <SelectTrigger id="idade">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="filhote">Filhote</SelectItem>
              <SelectItem value="adulto">Adulto</SelectItem>
              <SelectItem value="senior">Sênior</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="temperamento" className="text-sm font-medium mb-2 block">
            Temperamento
          </Label>
          <Select value={filters.temperamento || 'all'} onValueChange={(value) => onFilterChange('temperamento', value === 'all' ? '' : value)}>
            <SelectTrigger id="temperamento">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="calmo">Calmo</SelectItem>
              <SelectItem value="brincalhao">Brincalhão</SelectItem>
              <SelectItem value="sociavel">Sociável</SelectItem>
              <SelectItem value="energico">Energético</SelectItem>
              <SelectItem value="carinhoso">Carinhoso</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="castrado" className="text-sm font-medium mb-2 block">
            Castração
          </Label>
          <Select value={filters.castrado || 'all'} onValueChange={(value) => onFilterChange('castrado', value === 'all' ? '' : value)}>
            <SelectTrigger id="castrado">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="sim">Castrado</SelectItem>
              <SelectItem value="nao">Não castrado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="vacinado" className="text-sm font-medium mb-2 block">
            Vacinação
          </Label>
          <Select value={filters.vacinado || 'all'} onValueChange={(value) => onFilterChange('vacinado', value === 'all' ? '' : value)}>
            <SelectTrigger id="vacinado">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              <SelectItem value="em_dia">Em dia</SelectItem>
              <SelectItem value="parcial">Parcial</SelectItem>
              <SelectItem value="nao">Sem vacinas</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {typeof resultCount === 'number' && (
        <div className="mt-6 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            {resultCount === 0 
              ? "Nenhum animal encontrado com os filtros selecionados"
              : `${resultCount} ${resultCount === 1 ? 'animal encontrado' : 'animais encontrados'}`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default AnimalFilters;