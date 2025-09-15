import { Animal } from "@/components/Animals/AnimalCard";
import ivar from "@/assets/ivar.jpg";
import dog1 from "@/assets/dog-1.jpg";
import dog2 from "@/assets/dog-2.jpg";
import miloca from "@/assets/miloca.jpg"
import sasha from "@/assets/sasha.jpg"

export const mockAnimals: Animal[] = [
  {
    id: "1",
    nome: "Ivar",
    especie: "gato",
    sexo: "macho",
    porte: "pequeno",
    idade_aproximada: "2 anos",
    peso_estimado: "3.5kg",
    castrado: true,
    vacinado: "em_dia",
    vermifugado: true,
    temperamento: ["calmo", "carinhoso", "independente"],
    sociavel_com: ["crianças", "gatos"],
    historia: "Ivar foi encontrado em uma caixinha na porta da ONG quando ainda era filhote. Cresceu conosco e se tornou um gatinho muito carinhoso e bem socializado.",
    fotos: [ivar],
    status: "disponivel",
    data_resgate: "2023-01-15",
    local_resgate: "Jacarei, SP",
    exibir_em_destaque: true,
    slug: "Ivar-gato-carinhoso",
    cor:"azul"

  },
  {
    id: "2",
    nome: "Lobinho",
    especie: "cachorro",
    sexo: "macho",
    porte: "medio",
    idade_aproximada: "3 anos",
    peso_estimado: "15kg",
    castrado: true,
    vacinado: "em_dia",
    vermifugado: true,
    temperamento: ["brincalhao", "sociavel", "energico"],
    sociavel_com: ["crianças", "cães"],
    historia: "Lobinho foi resgatado das ruas em estado de desnutrição. Após meses de cuidados e muito amor, se recuperou completamente e está pronto para encontrar sua família.",
    fotos: [dog1],
    status: "disponivel",
    data_resgate: "2023-02-20",
    local_resgate: "Centro - Sjc, SP",
    exibir_em_destaque: true,
    slug: "Lobinho-beagle-brincalhao"
  },
  {
    id: "3",
    nome: "mc Tita",
    especie: "gato",
    sexo: "femea",
    porte: "medio",
    idade_aproximada: "4 anos",
    peso_estimado: "8kg",
    castrado: true,
    vacinado: "em_dia",
    vermifugado: true,
    temperamento: ["inteligente", "leal", "ativa"],
    sociavel_com: ["crianças", "cães"],
    historia: "Tita é uma gatinha que demonstra grande inteligência e lealdade. Precisa de uma família ativa que possa dar a ela os estímulos mentais e físicos de que precisa.",
    fotos: [dog2],
    status: "disponivel",
    data_resgate: "2023-03-10",
    local_resgate: "Pinheiros, SP",
    exibir_em_destaque: true,
    slug: "tita-gata-inteligente"
  },
  {
    id: "4",
    nome: "Simba",
    especie: "gato",
    sexo: "macho",
    porte: "medio",
    idade_aproximada: "1 ano",
    peso_estimado: "4kg",
    castrado: true,
    vacinado: "parcial",
    vermifugado: true,
    temperamento: ["brincalhao", "curioso", "sociavel"],
    sociavel_com: ["crianças", "gatos", "cães"],
    historia: "Simba é um gatinho jovem e cheio de energia. Adora brincar e explorar. É muito sociável e se dá bem com outros animais.",
    fotos: [miloca],
    status: "disponivel",
    data_resgate: "2023-04-05",
    local_resgate: "Itaim Bibi, SP",
    exibir_em_destaque: false,
    slug: "simba-gato-brincalhao"
  },
  {
    id: "5",
    nome: "Sasha",
    especie: "cachorro",
    sexo: "femea",
    porte: "pequeno",
    idade_aproximada: "6 anos",
    peso_estimado: "8kg",
    castrado: true,
    vacinado: "em_dia",
    vermifugado: true,
    temperamento: ["calmo", "carinhoso", "obediente"],
    sociavel_com: ["crianças", "cães"],
    historia: "Mel é uma cadelinha mais madura, muito calma e carinhosa. Ideal para famílias que buscam um companheiro tranquilo e afetuoso.",
    fotos: [sasha],
    status: "disponivel",
    data_resgate: "2023-01-30",
    local_resgate: "Moema, SP",
    exibir_em_destaque: false,
    slug: "mel-cadela-carinhosa"
  },
  {
    id: "6",
    nome: "Zeca",
    especie: "cachorro",
    sexo: "macho",
    porte: "grande",
    idade_aproximada: "5 anos",
    peso_estimado: "25kg",
    castrado: true,
    vacinado: "em_dia",
    vermifugado: true,
    temperamento: ["protetor", "leal", "calmo"],
    sociavel_com: ["adultos"],
    necessidades_especiais: "Precisa de espaço amplo",
    historia: "Zeca é um cão de grande porte muito leal e protetor. Ideal para famílias com experiência com cães grandes e que tenham espaço adequado.",
    fotos: [dog2],
    status: "disponivel",
    data_resgate: "2023-02-15",
    local_resgate: "Zona Norte, SP",
    exibir_em_destaque: false,
    slug: "zeca-cao-protetor"
  }
];

export const getAnimalById = (id: string): Animal | undefined => {
  return mockAnimals.find(animal => animal.id === id);
};

export const getAnimalBySlug = (slug: string): Animal | undefined => {
  return mockAnimals.find(animal => animal.slug === slug);
};

export const getFeaturedAnimals = (): Animal[] => {
  return mockAnimals.filter(animal => animal.exibir_em_destaque && animal.status === "disponivel");
};