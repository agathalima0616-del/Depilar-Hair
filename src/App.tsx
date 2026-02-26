/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Scissors, 
  Sparkles, 
  Heart, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  Clock,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_NUMBER = "5592992464507";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Gostaria de agendar um serviço no Depilar Hair.`;

const Nav = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="font-serif text-2xl font-bold text-brand-dark tracking-tighter">
          Depilar <span className="text-pink-500">Hair</span>
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider">
        <a href="#servicos" className="hover:text-pink-500 transition-colors">Serviços</a>
        <a href="#diferenciais" className="hover:text-pink-500 transition-colors">Diferenciais</a>
        <a href="#promocoes" className="hover:text-pink-500 transition-colors">Promoções</a>
        <a href="#contato" className="hover:text-pink-500 transition-colors">Contato</a>
      </div>
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-whatsapp text-white px-6 py-2.5 rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg shadow-green-200"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">Agendar Agora</span>
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920" 
        alt="Salão de Beleza" 
        className="w-full h-full object-cover opacity-20"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#fdfcfb]/50 via-transparent to-[#fdfcfb]" />
    </div>
    
    <div className="section-padding relative z-10 grid md:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-xs font-bold uppercase tracking-widest mb-6">
          <Sparkles size={14} />
          <span>Beleza e Autoestima em Primeiro Lugar</span>
        </div>
        <h1 className="font-serif text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-brand-dark">
          ✨ Depilar Hair – Sinta-se <span className="italic text-pink-500 underline decoration-pink-200 underline-offset-8">Incrível</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
          Atendimento personalizado, profissionais especializados e serviços de alta qualidade em Manaus para realçar sua beleza natural.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-green-600 transition-all shadow-xl shadow-green-100 group"
          >
            <MessageCircle className="group-hover:animate-bounce" />
            Agende Agora no WhatsApp
          </a>
          <a 
            href="#servicos"
            className="bg-white border-2 border-pink-200 text-pink-600 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center hover:bg-pink-50 transition-all"
          >
            Ver Serviços
          </a>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative"
      >
        <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
          <img 
            src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" 
            alt="Cabelo Feminino" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-pink-50 flex items-center gap-4">
          <div className="bg-pink-500 text-white w-12 h-12 rounded-full flex items-center justify-center">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Experiência</p>
            <p className="font-serif text-xl font-bold">+10 Anos Cuidando de Você</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: "Cabelos",
      description: "Cortes modernos, mechas no papel e progressiva com os melhores produtos.",
      icon: <Scissors className="text-pink-500" size={32} />,
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Unhas",
      description: "Esmaltação em gel, manicure e pedicure profissional para mãos impecáveis.",
      icon: <Sparkles className="text-pink-500" size={32} />,
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Depilação",
      description: "Técnica profissional para uma pele lisa, macia e muito bem cuidada.",
      icon: <Heart className="text-pink-500" size={32} />,
      image: "https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section id="servicos" className="section-padding">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Nossos Serviços</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">Excelência em cada detalhe para realçar o que há de melhor em você.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-pink-50 group transition-all hover:shadow-xl"
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="mb-4">{service.icon}</div>
              <h3 className="font-serif text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <a href={WHATSAPP_LINK} className="text-pink-500 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Saber mais <MessageCircle size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Differentials = () => {
  const items = [
    "Atendimento personalizado e acolhedor",
    "Profissionais especializados e atenciosos",
    "Produtos de alta qualidade",
    "Ambiente moderno e confortável"
  ];

  return (
    <section id="diferenciais" className="bg-pink-50 py-20">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Por que escolher o Depilar Hair?</h2>
          <div className="space-y-6">
            {items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="bg-white text-pink-500 p-2 rounded-full shadow-sm">
                  <CheckCircle2 size={24} />
                </div>
                <p className="text-lg font-medium text-gray-700">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-white rounded-3xl border border-pink-100 shadow-sm">
            <p className="italic text-gray-600 leading-relaxed">
              "Há mais de 10 anos, Depilar Hair cuida da mulher manauara com paixão e dedicação, oferecendo um ambiente acolhedor e serviços de alta qualidade."
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-full overflow-hidden border-[16px] border-white shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800" 
              alt="Ambiente do Salão" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute top-0 right-0 bg-brand-gold text-white p-6 rounded-3xl shadow-lg transform rotate-12">
            <p className="text-3xl font-bold">10+</p>
            <p className="text-xs uppercase font-bold tracking-widest">Anos de História</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { text: "Ótimo atendimento, profissionais excelentes no que fazem e ambiente acolhedor.", author: "Cliente Satisfeita" },
    { text: "É sempre muito maravilhoso estar todas as quintas-feiras com as meninas.", author: "Cliente Fiel" },
    { text: "Ótimo atendimento, serviço de qualidade e boa localização 😉", author: "Cliente Feliz" }
  ];

  return (
    <section className="section-padding">
      <div className="text-center mb-16">
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => <Star key={i} className="text-brand-gold fill-brand-gold" size={20} />)}
        </div>
        <h2 className="font-serif text-4xl font-bold mb-2">4,9/5 Estrelas</h2>
        <p className="text-gray-500">Baseado em 177 comentários de clientes reais</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[32px] border border-pink-50 shadow-sm relative">
            <div className="absolute -top-4 left-8 text-6xl text-pink-100 font-serif">“</div>
            <p className="text-gray-700 mb-6 relative z-10 italic leading-relaxed">
              {review.text}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 font-bold">
                {review.author[0]}
              </div>
              <p className="font-bold text-sm">{review.author}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Promotions = () => (
  <section id="promocoes" className="bg-brand-dark text-white py-24">
    <div className="section-padding">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">Promoções Imperdíveis</h2>
        <p className="text-gray-400">Aproveite nossos combos especiais da semana.</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 border border-white/10 p-10 rounded-[40px] flex flex-col md:flex-row gap-8 items-center"
        >
          <div className="bg-pink-500/20 p-6 rounded-3xl">
            <Scissors size={48} className="text-pink-500" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">Mechas + Escova</h3>
            <p className="text-gray-400 mb-4">Transformação completa para iluminar seu visual.</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-pink-500">R$ 120</span>
              <span className="text-sm text-gray-500 line-through">R$ 180</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 border border-white/10 p-10 rounded-[40px] flex flex-col md:flex-row gap-8 items-center"
        >
          <div className="bg-brand-gold/20 p-6 rounded-3xl">
            <Sparkles size={48} className="text-brand-gold" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">Combo Unhas + Depilação</h3>
            <p className="text-gray-400 mb-4">Cuidado essencial para se sentir leve e bonita.</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-brand-gold">R$ 90</span>
              <span className="text-sm text-gray-500 line-through">R$ 130</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      <div className="mt-16 text-center">
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-whatsapp text-white px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform"
        >
          <MessageCircle size={24} />
          Quero Garantir Minha Promoção
        </a>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contato" className="section-padding">
    <div className="grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Onde Estamos</h2>
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="bg-pink-100 text-pink-500 p-3 rounded-2xl h-fit">
              <MapPin size={24} />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">Endereço</p>
              <p className="text-gray-600">Ao lado da Escola Graziela Ribeiro</p>
              <p className="text-gray-600">Av. Rodrigo Otávio, 1240 – São Lázaro, Manaus – AM</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-green-100 text-green-600 p-3 rounded-2xl h-fit">
              <Phone size={24} />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">WhatsApp</p>
              <p className="text-gray-600">(92) 99246-4507</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-brand-gold/10 text-brand-gold p-3 rounded-2xl h-fit">
              <Clock size={24} />
            </div>
            <div>
              <p className="font-bold text-lg mb-1">Horário de Atendimento</p>
              <p className="text-gray-600">Segunda a Sábado: 08h às 18h</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 flex gap-4">
          <a href="#" className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all">
            <Instagram size={24} />
          </a>
          <a href="#" className="w-12 h-12 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all">
            <Facebook size={24} />
          </a>
        </div>
      </div>
      
      <div className="rounded-[40px] overflow-hidden shadow-xl border border-pink-100 h-[450px]">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.896684784655!2d-59.9845184!3d-3.1219444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x926c107f90f07f9b%3A0x8f0f0f0f0f0f0f0f!2sAv.%20Rodrigo%20Ot%C3%A1vio%2C%201240%20-%20S%C3%A3o%20L%C3%A1zaro%2C%20Manaus%20-%20AM%2C%2069073-000!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white border-t border-pink-100 py-12">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <span className="font-serif text-2xl font-bold text-brand-dark tracking-tighter">
          Depilar <span className="text-pink-500">Hair</span>
        </span>
      </div>
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} Depilar Hair. Todos os direitos reservados.
      </p>
      <div className="flex gap-6 text-sm text-gray-500">
        <a href="#" className="hover:text-pink-500">Privacidade</a>
        <a href="#" className="hover:text-pink-500">Termos</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Services />
      <Differentials />
      <Testimonials />
      <Promotions />
      <Contact />
      <Footer />
      
      {/* Floating WhatsApp Button for Mobile */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-whatsapp text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform md:hidden"
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
}
