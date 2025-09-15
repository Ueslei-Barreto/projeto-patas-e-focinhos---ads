import Layout from "@/components/Layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare,
  Send,
  Heart
} from "lucide-react";
import { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    alert('Mensagem enviada com sucesso! Retornaremos o contato em breve.');
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
      mensagem: ''
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "WhatsApp",
      content: "(12) 99134-7469",
      action: () => window.open('https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre a Patas e Focinhos.', '_blank')
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "analisedev@patasefocinhos.org",
      action: () => window.open('mailto:contato@patasefocinhos.org', '_blank')
    },
    {
      icon: MapPin,
      title: "Endereço",
      content: "Rua das patasefocinhos, 123\nJacarei, São Paulo - SP\nCEP: 12321-340",
      action: () => window.open('https://maps.app.goo.gl/mHj41uc15wpe1XVZ7', '_blank')
    },
    {
      icon: Clock,
      title: "Horários",
      content: "Segunda a Sábado\n9h às 17h\nDomingo: Emergências",
      action: null
    }
  ];

  const subjects = [
    "Adoção",
    "Voluntariado",
    "Doação",
    "Lar temporário",
    "Parcerias",
    "Imprensa",
    "Outros"
  ];

  return (
    <Layout
      title="Contato - Patas e Focinhos"
      description="Entre em contato com a Patas e Focinhos. Estamos prontos para esclarecer dúvidas sobre adoção, voluntariado, doações e parcerias."
      keywords="contato patas e focinhos, telefone, WhatsApp, email, endereço, São Paulo, formulário contato"
    >
      <section className="bg-blue-light py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-navy mb-4">
            Entre em Contato
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos aqui para esclarecer suas dúvidas sobre adoção, voluntariado, 
            doações e parcerias. Fale conosco!
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="card-gentle text-center group hover:scale-105 transition-transform duration-200">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-blue-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-medium group-hover:text-blue-medium-foreground transition-colors duration-200">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-poppins font-semibold text-lg mb-2">{info.title}</h3>
                  <p className="text-muted-foreground text-sm whitespace-pre-line mb-4">
                    {info.content}
                  </p>
                  {info.action && (
                    <Button
                      onClick={info.action}
                      variant="outline"
                      size="sm"
                      className="text-xs"
                    >
                      {info.title === "WhatsApp" ? "Conversar" : 
                       info.title === "E-mail" ? "Enviar e-mail" : "Ver no mapa"}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl">
                    <MessageSquare className="w-6 h-6 mr-2 text-blue-medium" />
                    Envie sua mensagem
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nome">Nome completo *</Label>
                        <Input
                          id="nome"
                          type="text"
                          required
                          value={formData.nome}
                          onChange={(e) => setFormData({...formData, nome: e.target.value})}
                          placeholder="Seu nome completo"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">E-mail *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="telefone">WhatsApp</Label>
                        <Input
                          id="telefone"
                          type="tel"
                          value={formData.telefone}
                          onChange={(e) => setFormData({...formData, telefone: e.target.value})}
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                      <div>
                        <Label htmlFor="assunto">Assunto *</Label>
                        <Select 
                          value={formData.assunto} 
                          onValueChange={(value) => setFormData({...formData, assunto: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o assunto" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((subject) => (
                              <SelectItem key={subject} value={subject}>
                                {subject}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="mensagem">Mensagem *</Label>
                      <Textarea
                        id="mensagem"
                        required
                        value={formData.mensagem}
                        onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                        placeholder="Digite sua mensagem aqui..."
                        rows={6}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="btn-primary w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Enviando..."
                      ) : (
                        <>
                          <Send className="mr-2 w-5 h-5" />
                          Enviar mensagem
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-6 h-6 mr-2 text-blue-medium" />
                    Nossa Localização
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-blue-light rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-blue-medium mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        Mapa interativo disponível em breve
                      </p>
                      <Button
                        onClick={() => window.open('https://maps.app.goo.gl/3YNeWoB9D9DmSwD5A', '_blank')}
                        variant="outline"
                        size="sm"
                        className="mt-2"
                      >
                        Ver no Google Maps
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Endereço:</strong> Rua das patasefucinhos, 123 - Jacarei - SP
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle>Contato Rápido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Gostaria de informações sobre adoção de animais.', '_blank')}
                    className="btn-primary w-full justify-start"
                  >
                    <Phone className="mr-3 w-5 h-5" />
                    WhatsApp - Adoção
                  </Button>
                  
                  <Button
                    onClick={() => window.open('https://wa.me/5511999999999?text=Olá! Tenho interesse em ser voluntário.', '_blank')}
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Heart className="mr-3 w-5 h-5" />
                    WhatsApp - Voluntariado
                  </Button>

                  <Button
                    onClick={() => window.open('mailto:contato@patasefocinhos.org', '_blank')}
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Mail className="mr-3 w-5 h-5" />
                    E-mail Geral
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-gentle">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="w-6 h-6 mr-2 text-blue-medium" />
                    Horários de Atendimento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Segunda a Sexta:</span>
                      <span className="font-medium">9h às 17h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado:</span>
                      <span className="font-medium">9h às 15h</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Domingo:</span>
                      <span className="font-medium">Emergências</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    💡 Para emergências fora do horário, use o WhatsApp. 
                    Respondemos o mais rápido possível.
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
              Perguntas Frequentes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Encontre respostas rápidas para as dúvidas mais comuns.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="card-gentle">
              <CardContent className="p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3">
                  Como funciona o processo de adoção?
                </h3>
                <p className="text-muted-foreground text-sm">
                  O processo inclui entrevista, visita domiciliar, período de adaptação 
                  e acompanhamento pós-adoção. Tudo para garantir o bem-estar do animal.
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle">
              <CardContent className="p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3">
                  Posso visitar os animais antes de adotar?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Sim! Agende uma visita através do WhatsApp. É importante que haja 
                  uma conexão entre você e o pet antes da adoção.
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle">
              <CardContent className="p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3">
                  Os animais são castrados e vacinados?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Todos os nossos animais são castrados, vacinados e vermifugados 
                  antes da adoção. Fornecemos toda a documentação veterinária.
                </p>
              </CardContent>
            </Card>

            <Card className="card-gentle">
              <CardContent className="p-6">
                <h3 className="font-poppins font-semibold text-lg mb-3">
                  Como posso ajudar se não posso adotar?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Você pode ser voluntário, lar temporário, fazer doações financeiras 
                  ou de itens, ou ajudar divulgando nosso trabalho.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;