import React from 'react';
import { 
  Wind, 
  Moon, 
  Brain, 
  Coffee, 
  Heart, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  BookOpen, 
  Clock,
  Leaf,
  Users
} from 'lucide-react';
import { Button } from './components/Button';
import { Accordion } from './components/Accordion';
import { FaqItem, Testimonial } from './types';

const App: React.FC = () => {
  const CHECKOUT_LINK = "https://www.google.com.br";

  const scrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Maria",
      age: 52,
      text: "Senti melhora logo nos primeiros dias… O guia é leve, direto e mudou meu emocional.",
      image: "https://picsum.photos/id/64/150/150"
    },
    {
      id: 2,
      name: "Patrícia",
      age: 47,
      text: "Eu vivia com ansiedade alta. Agora consigo controlar minha respiração, meus pensamentos e até durmo melhor.",
      image: "https://picsum.photos/id/65/150/150"
    },
    {
      id: 3,
      name: "Sandra",
      age: 58,
      text: "Eu precisava desse cuidado. Esse e-book me trouxe paz.",
      image: "https://picsum.photos/id/338/150/150"
    }
  ];

  const faqs: FaqItem[] = [
    { question: "O e-book é físico ou digital?", answer: "É digital, entregue por e-mail imediatamente após a confirmação do pagamento." },
    { question: "Tenho mais de 60 anos, serve para mim?", answer: "Sim! O guia foi criado pensando nas necessidades hormonais e emocionais de mulheres a partir dos 45, sem limite de idade." },
    { question: "Posso aplicar as técnicas mesmo sendo iniciante?", answer: "Com certeza. Todas as técnicas são explicadas de forma simples, direta e prática." },
    { question: "Por quanto tempo terei acesso?", answer: "O acesso é vitalício. Você pode baixar e ler quando e onde quiser." }
  ];

  return (
    <div className="min-h-screen font-sans text-brand-text bg-brand-white overflow-x-hidden">
      
      {/* SECTION 1: HERO */}
      <section className="relative py-12 lg:py-24 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-brand-light to-transparent opacity-50 rounded-bl-[100px] -z-10"></div>
        <div className="container mx-auto px-6 lg:px-12 flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-brand-primary leading-tight">
              🌸 Viva com Mais Leveza: <span className="text-brand-dark">Reduza a Ansiedade</span> e Recupere Sua Qualidade de Vida
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Um guia especialmente criado para mulheres acima de 45 anos que desejam equilíbrio emocional, paz interior e bem-estar diário.
            </p>
            <div className="pt-4">
              <Button onClick={scrollToOffer} variant="primary">
                QUERO MEU E-BOOK AGORA
              </Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center relative">
             {/* Abstract decorative blob */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 lg:w-[500px] lg:h-[500px] bg-brand-primary/20 rounded-full blur-3xl"></div>
             {/* Mockup */}
             <div className="relative z-10 transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500 shadow-2xl rounded-lg overflow-hidden border-4 border-white w-64 lg:w-80 aspect-square">
                 <img src="https://archive.org/download/guia-essencial-bem-estar-feminino/guia-essencial-bem-estar-feminino.jpg" alt="Capa do Ebook - Guia Essencial do Bem-estar Feminino" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AUDIENCE */}
      <section className="py-16 bg-brand-light">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">
            Este guia é para mulheres que…
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Sofrem com ansiedade e pensamentos acelerados",
              "Sentem cansaço mental e emocional",
              "Têm dificuldade em dormir",
              "Cuidam de todo mundo mas esquecem de si mesmas",
              "Estão passando por mudanças emocionais e hormonais",
              "Desejam qualidade de vida, bem-estar e paz interior"
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-6 h-6 text-brand-primary flex-shrink-0 mt-1" />
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE PROBLEM */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-brand-text mb-6">
            Você não precisa se sentir assim todos os dias…
          </h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-gray-600 leading-relaxed">
            A ansiedade após os 45 anos não é frescura, não é fraqueza — é consequência de mudanças hormonais, excesso de responsabilidades e falta de autocuidado.
            <br /><br />
            <span className="font-semibold text-brand-dark">Mas você não precisa continuar presa nesse ciclo de medo, insegurança e preocupação constante.</span>
          </p>
        </div>
      </section>

      {/* SECTION 4: FEATURES */}
      <section className="py-16 bg-white border-y border-brand-light">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">
            O que você vai encontrar dentro deste guia?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: <Wind className="w-6 h-6" />, text: "Técnicas simples e eficazes de respiração" },
              { icon: <Activity className="w-6 h-6" />, text: "Exercícios rápidos que acalmam o corpo" },
              { icon: <Leaf className="w-6 h-6" />, text: "Hábitos diários para reduzir a ansiedade" },
              { icon: <Coffee className="w-6 h-6" />, text: "Alimentação que ajuda a controlar o emocional" },
              { icon: <Moon className="w-6 h-6" />, text: "Como dormir melhor e acordar renovada" },
              { icon: <Clock className="w-6 h-6" />, text: "Organização da rotina para reduzir estresse" },
              { icon: <Heart className="w-6 h-6" />, text: "Como fortalecer autoestima e emoções" },
              { icon: <Brain className="w-6 h-6" />, text: "Métodos para controlar pensamentos acelerados" },
              { icon: <ShieldCheck className="w-6 h-6" />, text: "Quando buscar ajuda profissional" },
            ].map((feature, index) => (
              <div key={index} className="bg-brand-light/30 border border-brand-primary/20 p-6 rounded-2xl flex items-center gap-4 hover:bg-brand-light/60 transition-colors">
                <div className="bg-brand-white p-3 rounded-full shadow-sm text-brand-dark">
                  {feature.icon}
                </div>
                <p className="font-medium text-gray-700">{feature.text}</p>
              </div>
            ))}
            {/* Full width item */}
            <div className="sm:col-span-2 lg:col-span-3 bg-brand-primary/10 border border-brand-primary/20 p-6 rounded-2xl flex items-center justify-center gap-4">
              <BookOpen className="w-6 h-6 text-brand-dark" />
              <p className="font-bold text-brand-dark text-lg">Bônus: Checklist diário de bem-estar</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MESSAGE */}
      <section className="py-20 bg-brand-light text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-dark mb-6">
            Você merece viver com leveza. Independente da idade.
          </h2>
          <p className="text-lg lg:text-xl text-gray-700 leading-relaxed italic">
            "O que você viveu até agora não precisa definir como será sua vida daqui pra frente.
            Com pequenas ações diárias, você pode transformar sua saúde emocional e viver com mais alegria, calma e confiança."
          </p>
        </div>
      </section>

      {/* SECTION 6: BENEFITS (BEFORE & AFTER) */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-center text-brand-text mb-12">
            Como sua vida pode mudar:
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Before */}
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-500 mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6" /> ANTES
              </h3>
              <ul className="space-y-4">
                {["Sono leve e cansativo", "Mente acelerada", "Irritação por qualquer coisa", "Sensação de exaustão", "Ansiedade constante", "Falta de energia"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-600">
                    <div className="w-2 h-2 bg-gray-300 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="bg-brand-light p-8 rounded-3xl border border-brand-primary/30 relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary opacity-10 rounded-bl-full"></div>
              <h3 className="text-xl font-bold text-brand-dark mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6" /> DEPOIS
              </h3>
              <ul className="space-y-4">
                {["Noites de descanso real", "Mais calma e clareza mental", "Emoções equilibradas", "Mais energia no dia a dia", "Controle da ansiedade", "Vida com mais leveza e autoestima"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-brand-dark" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section className="py-16 bg-brand-light/50">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-center text-brand-dark mb-12">
            O que mulheres como você estão dizendo:
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <span className="text-sm text-gray-500">{t.age} anos</span>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{t.text}"</p>
                <div className="flex mt-4 text-brand-primary">
                  {'★★★★★'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-brand-white border-2 border-brand-light rounded-3xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold text-brand-text mb-8">
              Simples, Direto e Feito para Mulheres Reais
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              {[
                "Não é complicado",
                "Não exige longos exercícios",
                "100% prático",
                "Pode aplicar no mesmo dia",
                "Criado baseado em necessidades reais",
                "Linguagem acessível e acolhedora"
              ].map((reason, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand-dark font-bold">
                    ✓
                  </div>
                  <span className="text-lg text-gray-700">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 & 10: OFFER & CTA */}
      <section id="offer" className="py-20 bg-brand-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">🔥 Oferta Exclusiva de Lançamento</h2>
          <div className="bg-white/10 backdrop-blur-md inline-block rounded-2xl p-8 lg:p-12 border border-white/20 shadow-2xl mb-8 max-w-lg w-full">
            <p className="text-lg text-rose-100 mb-2 line-through opacity-80">De R$49,90</p>
            <p className="text-5xl lg:text-6xl font-extrabold mb-4">R$37,00</p>
            <p className="text-sm mb-8 font-medium tracking-wide uppercase">Apenas uma vez • Acesso Vitalício</p>
            
            <ul className="text-left space-y-3 mb-8 max-w-xs mx-auto">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Acesso imediato</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Download ilimitado</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Conteúdo 100% digital</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-yellow-300" /> <span className="font-bold">Bônus:</span> Checklist diário</li>
            </ul>

            <Button 
              href={CHECKOUT_LINK} 
              variant="white" 
              fullWidth 
              className="text-brand-dark font-extrabold hover:bg-gray-100 shadow-none"
            >
              QUERO ADQUIRIR MEU E-BOOK AGORA
            </Button>
            <div className="mt-4 flex flex-col gap-1 text-xs text-white/80">
              <div className="flex justify-center gap-4">
                <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3"/> Pagamento Seguro</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> Garantia de 7 dias</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: GUARANTEE */}
      <section className="py-16 bg-white text-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="inline-block p-4 bg-brand-light rounded-full mb-6">
            <ShieldCheck className="w-12 h-12 text-brand-dark" />
          </div>
          <h2 className="text-3xl font-bold text-brand-text mb-4">Garantia Risco Zero</h2>
          <p className="text-lg text-gray-600">
            Se você não sentir diferença nos primeiros 7 dias, devolvemos 100% do valor.
            Sem perguntas, sem complicação. O risco é todo nosso.
          </p>
        </div>
      </section>

      {/* SECTION 12: FAQ */}
      <section className="py-16 bg-brand-light">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-brand-dark mb-10">
            Perguntas Frequentes
          </h2>
          <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8">
            {faqs.map((faq, index) => (
              <Accordion key={index} title={faq.question} content={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-primary to-brand-dark text-center text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8">
            Sua nova vida começa com uma escolha.
          </h2>
          <Button variant="white" onClick={scrollToOffer} className="text-brand-dark px-12 py-5 text-xl shadow-xl">
            QUERO TRANSFORMAR MINHA VIDA HOJE
          </Button>
          <p className="mt-8 text-sm opacity-70">
            © 2023 Viva com Mais Leveza. Todos os direitos reservados.
          </p>
        </div>
      </section>

    </div>
  );
};

export default App;