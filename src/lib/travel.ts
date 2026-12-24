import { z } from 'zod';

// Imagens públicas do Wikimedia Commons; assim não dependem do armazenamento interno da Lovable.
const commons = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}`;
import floripa from '@/assets/florianopolis.asset.json';
import curitiba from '@/assets/curitiba.asset.json';
import balneario from '@/assets/balneario.asset.json';
import rio from '@/assets/rio.asset.json';
import saoPaulo from '@/assets/sao-paulo.asset.json';
import joinville from '@/assets/joinville.asset.json';
import portoAlegre from '@/assets/porto-alegre.asset.json';
import foz from '@/assets/foz.asset.json';
import convencional from '@/assets/convencional.asset.json';
import executivo from '@/assets/executivo.asset.json';
import semiLeito from '@/assets/semi-leito.asset.json';
import leito from '@/assets/leito.asset.json';

// Link direto de atendimento pelo WhatsApp.
export const WHATSAPP_LINK = 'https://api.whatsapp.com/send/?phone=5511967174108&text=Ol%C3%A1%21+Tenho+interesse+em+uma+viagem+e+gostaria+de+saber+mais+sobre+os+destinos%2C+valores+e+disponibilidade.&type=phone_number&app_absent=0';
export const SOCIAL_LINKS: { name: string; url: string }[] = [];
export const destinations = [
  { id: 'florianopolis', name: 'Florianópolis', state: 'Santa Catarina', uf: 'SC', image: commons('Ponte Hercilio Luz - Florianopolis - Santa Catarina.jpg'), description: 'Entre a Ponte Hercílio Luz e praias de águas cristalinas, descubra os encantos da Ilha da Magia.' },
  { id: 'curitiba', name: 'Curitiba', state: 'Paraná', uf: 'PR', image: commons('Curitiba Botanic Garden.jpg'), description: 'O Jardim Botânico, a Ópera de Arame e parques cheios de verde esperam por você.' },
  { id: 'balneario', name: 'Balneário Camboriú', state: 'Santa Catarina', uf: 'SC', image: commons('Orla da Praia Central, Balneário Camboriú SC.JPG'), description: 'A energia da Praia Central e a vista da FG Big Wheel tornam cada momento especial.' },
  { id: 'rio', name: 'Rio de Janeiro', state: 'Rio de Janeiro', uf: 'RJ', image: commons('Cidade Maravilhosa.jpg'), description: 'Do Cristo Redentor ao Pão de Açúcar, uma cidade que encanta em cada paisagem.' },
  { id: 'sao-paulo', name: 'São Paulo', state: 'São Paulo', uf: 'SP', image: commons('Vista aérea de la Avenida Paulista de São Paulo 02.jpg'), description: 'Cultura, gastronomia e novas descobertas na Avenida Paulista e no icônico MASP.' },
  { id: 'joinville', name: 'Joinville', state: 'Santa Catarina', uf: 'SC', image: commons('Holz Hotel, Joinville, Santa Catarina (2003).jpg'), description: 'Conheça as paisagens da cidade, seus jardins e a vista panorâmica do Mirante de Joinville.' },
  { id: 'porto-alegre', name: 'Porto Alegre', state: 'Rio Grande do Sul', uf: 'RS', image: commons('IBPA 17398 - Vista aérea da Orla Moacyr Scliar, na capital. O - 2018-10-02 - Luciano Lanes-PMPA (cropped).jpg'), description: 'Um pôr do sol na Orla do Guaíba e um passeio pelo Parque Farroupilha para guardar na memória.' },
  { id: 'foz', name: 'Foz do Iguaçu', state: 'Paraná', uf: 'PR', image: commons('Aerial Foz de Iguaçu 26 Nov 2005.jpg'), description: 'Sinta a força das Cataratas do Iguaçu e explore a natureza do Parque Nacional.' },
];
export const states = ['Todos', 'Paraná', 'Santa Catarina', 'Rio Grande do Sul', 'São Paulo', 'Rio de Janeiro'];
export const cities = destinations.map(d => d.name);
export interface TravelOffer { id: number; origin: string; destination: string; price: number; promoPrice: number }
// Demonstrative, editable values supplied in the brief. Not live fares or inventory.
export const offers: TravelOffer[] = [
  { id: 1, origin: 'Curitiba', destination: 'Florianópolis', price: 89.90, promoPrice: 77.90 },
  { id: 2, origin: 'Florianópolis', destination: 'Curitiba', price: 94.90, promoPrice: 81.99 },
  { id: 3, origin: 'Curitiba', destination: 'Balneário Camboriú', price: 69.90, promoPrice: 60.90 },
  { id: 4, origin: 'Balneário Camboriú', destination: 'Curitiba', price: 74.90, promoPrice: 64.99 },
  { id: 5, origin: 'São Paulo', destination: 'Rio de Janeiro', price: 109.90, promoPrice: 94.90 },
  { id: 6, origin: 'Rio de Janeiro', destination: 'São Paulo', price: 104.90, promoPrice: 90.99 },
  { id: 7, origin: 'Curitiba', destination: 'Joinville', price: 59.90, promoPrice: 51.90 },
  { id: 8, origin: 'Joinville', destination: 'Curitiba', price: 64.90, promoPrice: 55.99 },
  { id: 9, origin: 'Florianópolis', destination: 'Porto Alegre', price: 89.90, promoPrice: 77.66 },
  { id: 10, origin: 'Porto Alegre', destination: 'Florianópolis', price: 94.90, promoPrice: 81.59 },
  { id: 11, origin: 'Curitiba', destination: 'Foz do Iguaçu', price: 119.90, promoPrice: 103.90 },
  { id: 12, origin: 'São Paulo', destination: 'Curitiba', price: 109.90, promoPrice: 94.94 },
];
export const categories = [
  { name: 'Convencional', tag: 'O essencial para viajar', image: commons('Moving Bus on the Road.jpg'), text: 'Uma opção prática para quem busca uma viagem simples e confortável.' },
  { name: 'Executivo', tag: 'Mais espaço, mais conforto', image: commons('Bus moving on the road.jpg'), text: 'Uma experiência de viagem com mais espaço e poltronas confortáveis.' },
  { name: 'Semi-leito', tag: 'Relaxe durante o caminho', image: 'https://asset.kompas.com/crops/WrhSgfhsfqNBWKWZkxxUPDdSKI4%3D/0x133%3A1600x1200/750x500/data/photo/2022/12/09/6392f57697699.jpeg', text: 'Poltronas com maior reclinação para descansar ao longo do trajeto.' },
  { name: 'Leito', tag: 'Seu descanso em primeiro lugar', image: commons('Bus on route.jpeg'), text: 'Uma proposta de conforto ampliado para aproveitar a viagem descansando.' },
];
export const faqs = [
  { question: 'Como solicitar uma passagem?', answer: 'Selecione a origem, o destino, a data e as quantidades no formulário. Consulte o preço demonstrativo e use “Solicitar pelo WhatsApp”. Quando o atendimento estiver configurado, a mensagem será aberta para você revisar e enviar.' },
  { question: 'Como consultar os preços?', answer: 'Escolha uma das rotas apresentadas e consulte as ofertas. Todos os valores exibidos são demonstrativos: preços finais, horários e disponibilidade devem ser confirmados com o atendimento.' },
  { question: 'Como funciona o atendimento?', answer: 'A solicitação de informações será realizada pelo WhatsApp. O atendimento é feito pelo link oficial do WhatsApp. Consulte disponibilidade, horários e valores diretamente com a equipe.' },
  { question: 'Posso solicitar várias passagens?', answer: 'Sim. Informe a quantidade de passagens e de passageiros no formulário para incluí-las na sua mensagem. O atendimento deverá confirmar as condições e a disponibilidade para o grupo.' },
  { question: 'Como confirmar minha viagem?', answer: 'A consulta no site não reserva, emite ou confirma passagens. Confirme o valor final, a disponibilidade, o horário e as condições diretamente com o atendimento antes de viajar.' },
];
export function money(value: number) { return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value); }
export function discountedPrice(value: number) { return Math.round(value * 90) / 100; }
export function localToday(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
export function findOffer(origin: string, destination: string) { return offers.find(o => o.origin === origin && o.destination === destination); }
export function filterDestinations(state: string) { return states.includes(state) && state !== 'Todos' ? destinations.filter(d => d.state === state) : destinations; }
export function bookingSchema(today = localToday()) {
  return z.object({
    origin: z.string().max(100).refine(v => cities.includes(v), 'Selecione a cidade de origem.'),
    destination: z.string().max(100).refine(v => cities.includes(v), 'Selecione a cidade de destino.'),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe a data da viagem.').refine(v => { const parsed = new Date(`${v}T12:00:00`); return !Number.isNaN(parsed.getTime()) && localToday(parsed) === v; }, 'Informe uma data válida.').refine(v => v >= today, 'A data da viagem não pode estar no passado.'),
    tickets: z.number().int('Informe uma quantidade inteira.').min(1, 'Informe pelo menos uma passagem.').max(20, 'Consulte até 20 passagens por solicitação.'),
    passengers: z.number().int('Informe uma quantidade inteira.').min(1, 'Informe pelo menos um passageiro.').max(20, 'Consulte até 20 passageiros por solicitação.'),
  }).refine(v => v.origin !== v.destination, { message: 'A origem e o destino devem ser diferentes.', path: ['destination'] });
}
export type Booking = z.infer<ReturnType<typeof bookingSchema>>;
export function whatsappMessage(input: Booking) {
  const data = bookingSchema().parse(input);
  const price = findOffer(data.origin, data.destination)?.price;
  const promotionalPrice = findOffer(data.origin, data.destination)?.promoPrice;
  const formattedDate = data.date.split('-').reverse().join('/');
  return `Olá! Gostaria de solicitar informações sobre uma passagem da Expresso do Sul.\n\nOrigem: ${data.origin}\nDestino: ${data.destination}\nData da viagem: ${formattedDate}\nQuantidade de passagens: ${data.tickets}\nQuantidade de passageiros: ${data.passengers}\nPreço demonstrativo: ${price === undefined ? 'A consultar' : `${money(promotionalPrice!)} por passagem (10% de desconto; preço anterior ${money(price)})`}\n\nGostaria de confirmar disponibilidade e valores.`;
}
export function whatsappUrl(_message: string) { return WHATSAPP_LINK; }
export function pageMeta(title: string, description: string) {
  return { meta: [{ title: `${title} | Expresso do Sul` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Expresso do Sul` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
