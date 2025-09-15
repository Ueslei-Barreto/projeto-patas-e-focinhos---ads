import Layout from "@/components/Layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Heart, 
  DollarSign, 
  Package, 
  Users, 
  Home,
  FileText,
  Copy,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

const HowToHelpPage = () => {
  const [pixCopied, setPixCopied] = useState(false);
  const [volunteerForm, setVolunteerForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    cidade: '',
    experiencia: '',
    disponibilidade: '',
    interesse: '',
    mensagem: ''
  });

  const copyPixKey = () => {
    navigator.clipboard.writeText('patasefocinhos@contato.org');
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2000);
  };

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Obrigado pelo interesse! Entraremos em contato em breve.');
    setVolunteerForm({
      nome: '',
      email: '',
      telefone: '',
      cidade: '',
      experiencia: '',
      disponibilidade: '',
      interesse: '',
      mensagem: ''
    });
  };

  const donationItems = [
    "Ração para cães e gatos (todas as idades)",
    "Medicamentos veterinários",
    "Materiais de limpeza e higiene",
    "Jornais e papelão",
    "Caminhas e cobertores",
    "Coleiras e guias",
    "Brinquedos para pets",
    "Casinhas de madeira ou plástico",
    "Comedouros e bebedouros",
    "Material de escritório"
  ];

  const expenses = [
    { category: "Cuidados Veterinários", percentage: 45, description: "Consultas, cirurgias, vacinas e medicamentos" },
    { category: "Alimentação", percentage: 25, description: "Ração e suplementos para todos os animais" },
    { category: "Infraestrutura", percentage: 15, description: "Manutenção do abrigo e equipamentos" },
    { category: "Administração", percentage: 10, description: "Gestão administrativa e comunicação" },
    { category: "Outros", percentage: 5, description: "Transporte para resgates e adoções" }
  ];

  return (
    <Layout
      title="Como Ajudar - Patas e Focinhos"
      description="Descubra as várias formas de ajudar a Patas e Focinhos: doações financeiras, doação de itens, voluntariado e lar temporário. Sua ajuda transforma vidas."
      keywords="doação para animais, voluntariado ONG, lar temporário, ajudar animais, PIX doação, como ajudar ONG"
    >
      <section className="bg-blue-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-navy mb-4">
            Como Ajudar
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Existem várias formas de fazer a diferença na vida dos nossos pets. 
            Escolha a que mais combina com você e ajude a transformar vidas.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="card-gentle text-center group hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <DollarSign className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                <h3 className="font-poppins font-semibold text-lg mb-2">Doação Financeira</h3>
                <p className="text-muted-foreground text-sm">
                  Ajude com os custos veterinários e manutenção do abrigo
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle text-center group hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <Package className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                <h3 className="font-poppins font-semibold text-lg mb-2">Doação de Itens</h3>
                <p className="text-muted-foreground text-sm">
                  Doe ração, medicamentos e materiais necessários
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle text-center group hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                <h3 className="font-poppins font-semibold text-lg mb-2">Voluntariado</h3>
                <p className="text-muted-foreground text-sm">
                  Doe seu tempo e habilidades para ajudar nossos pets
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle text-center group hover:scale-105 transition-transform duration-200">
              <CardContent className="p-6">
                <Home className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                <h3 className="font-poppins font-semibold text-lg mb-2">Lar Temporário</h3>
                <p className="text-muted-foreground text-sm">
                  Ofereça um lar temporário para pets em recuperação
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-20 bg-background" id="doacoes">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
                Doações Financeiras
              </h2>
              <p className="text-lg text-muted-foreground">
                Suas doações são fundamentais para mantermos nosso trabalho de resgate e cuidado.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="w-6 h-6 mr-2 text-blue-medium" />
                    Doação via PIX
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Faça sua doação de forma rápida e segura através do PIX:
                  </p>
                  <div className="bg-blue-light p-4 rounded-lg mb-4">
                    <p className="font-medium text-center mb-2">Chave PIX (CNPJ):</p>
                    <div className="flex items-center justify-between bg-background p-3 rounded border">
                      <span className="font-mono text-sm">92.201.471/0001-86</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={copyPixKey}
                        className="ml-2"
                      >
                        {pixCopied ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Após a doação, envie o comprovante para nosso WhatsApp para acompanharmos.
                  </p>
                </CardContent>
              </Card>
              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-6 h-6 mr-2 text-blue-medium" />
                    Transparência
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Veja como utilizamos suas doações:
                  </p>
                  <div className="space-y-3">
                    {expenses.map((expense, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{expense.category}</span>
                          <span className="text-sm text-blue-medium font-medium">{expense.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-blue-medium h-2 rounded-full" 
                            style={{ width: `${expense.percentage}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{expense.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 section-light" id="itens">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
                Doação de Itens
              </h2>
              <p className="text-lg text-muted-foreground">
                Materiais que fazem toda a diferença no dia a dia dos nossos pets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {donationItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-background rounded-lg border">
                  <Package className="w-5 h-5 text-blue-medium flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Card className="card-gentle">
              <CardContent className="p-6">
                <h3 className="font-poppins font-semibold text-lg mb-4">Como entregar as doações:</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>Endereço:</strong> Rua das patasefocinhos, 123 - Jacarei, São Paulo - SP</p>
                  <p><strong>Horários:</strong> Segunda a sábado, das 9h às 17h</p>
                  <p><strong>Contato:</strong> (12) 99134-7469 (WhatsApp)</p>
                  <p className="text-sm">
                    💡 <strong>Dica:</strong> Entre em contato antes de vir para confirmarmos os itens mais necessários no momento.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-20 bg-background" id="voluntario">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
                Seja Voluntário
              </h2>
              <p className="text-lg text-muted-foreground">
                Junte-se ao nosso time de voluntários e ajude a transformar vidas!
              </p>
            </div>

            <Card className="card-gentle">
              <CardContent className="p-8">
                <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nome">Nome completo *</Label>
                      <Input
                        id="nome"
                        type="text"
                        required
                        value={volunteerForm.nome}
                        onChange={(e) => setVolunteerForm({...volunteerForm, nome: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">E-mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={volunteerForm.email}
                        onChange={(e) => setVolunteerForm({...volunteerForm, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="telefone">WhatsApp *</Label>
                      <Input
                        id="telefone"
                        type="tel"
                        placeholder="(11) 99999-9999"
                        required
                        value={volunteerForm.telefone}
                        onChange={(e) => setVolunteerForm({...volunteerForm, telefone: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="cidade">Cidade/UF *</Label>
                      <Input
                        id="cidade"
                        type="text"
                        placeholder="São Paulo, SP"
                        required
                        value={volunteerForm.cidade}
                        onChange={(e) => setVolunteerForm({...volunteerForm, cidade: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="experiencia">Experiência com animais</Label>
                    <Input
                      id="experiencia"
                      type="text"
                      placeholder="Ex: Sempre tive pets, trabalho com veterinária..."
                      value={volunteerForm.experiencia}
                      onChange={(e) => setVolunteerForm({...volunteerForm, experiencia: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="disponibilidade">Disponibilidade</Label>
                    <Input
                      id="disponibilidade"
                      type="text"
                      placeholder="Ex: Finais de semana, quartas à noite..."
                      value={volunteerForm.disponibilidade}
                      onChange={(e) => setVolunteerForm({...volunteerForm, disponibilidade: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="interesse">Área de interesse</Label>
                    <Input
                      id="interesse"
                      type="text"
                      placeholder="Ex: Resgates, cuidados, adoções, eventos..."
                      value={volunteerForm.interesse}
                      onChange={(e) => setVolunteerForm({...volunteerForm, interesse: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="mensagem">Mensagem (opcional)</Label>
                    <Textarea
                      id="mensagem"
                      placeholder="Conte um pouco sobre sua motivação para ser voluntário..."
                      value={volunteerForm.mensagem}
                      onChange={(e) => setVolunteerForm({...volunteerForm, mensagem: e.target.value})}
                    />
                  </div>

                  <Button type="submit" className="btn-primary w-full">
                    <Heart className="mr-2 w-5 h-5" />
                    Quero ser voluntário
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="py-20 section-light" id="lar-temporario">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-poppins font-bold text-3xl md:text-4xl text-navy mb-4">
              Lar Temporário
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Um lar temporário é fundamental para a recuperação de animais em tratamento ou filhotes que precisam de cuidados especiais.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="card-gentle">
                <CardContent className="p-6 text-center">
                  <Home className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-lg mb-2">Ambiente Seguro</h3>
                  <p className="text-muted-foreground text-sm">
                    Ofereça um ambiente seguro e amoroso para recuperação
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gentle">
                <CardContent className="p-6 text-center">
                  <Heart className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-lg mb-2">Cuidado Individual</h3>
                  <p className="text-muted-foreground text-sm">
                    Proporcione atenção individual que acelera a socialização
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gentle">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-blue-medium mx-auto mb-4" />
                  <h3 className="font-poppins font-semibold text-lg mb-2">Apoio Total</h3>
                  <p className="text-muted-foreground text-sm">
                    Fornecemos toda assistência veterinária e orientação necessária
                  </p>
                </CardContent>
              </Card>
            </div>

            <Button
              onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Tenho interesse em ser um lar temporário.', '_blank')}
              className="btn-hero"
            >
              Quero ser um lar temporário
              <Home className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HowToHelpPage;