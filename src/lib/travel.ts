import { z } from 'zod';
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

// Configure with country code + area code + number, digits only. Empty until approved.
export const WHATSAPP_NUMBER: string = '5511967174108';
export const SOCIAL_LINKS: { name: string; url: string }[] = [];
export const destinations = [
  { id: 'florianopolis', name: 'Florianópolis', state: 'Santa Catarina', uf: 'SC', image: floripa.url, description: 'Entre a Ponte Hercílio Luz e praias de águas cristalinas, descubra os encantos da Ilha da Magia.' },
  { id: 'curitiba', name: 'Curitiba', state: 'Paraná', uf: 'PR', image: curitiba.url, description: 'O Jardim Botânico, a Ópera de Arame e parques cheios de verde esperam por você.' },
  { id: 'balneario', name: 'Balneário Camboriú', state: 'Santa Catarina', uf: 'SC', image: balneario.url, description: 'A energia da Praia Central e a vista da FG Big Wheel tornam cada momento especial.' },
  { id: 'rio', name: 'Rio de Janeiro', state: 'Rio de Janeiro', uf: 'RJ', image: rio.url, description: 'Do Cristo Redentor ao Pão de Açúcar, uma cidade que encanta em cada paisagem.' },
  { id: 'sao-paulo', name: 'São Paulo', state: 'São Paulo', uf: 'SP', image: saoPaulo.url, description: 'Cultura, gastronomia e novas descobertas na Avenida Paulista e no icônico MASP.' },
  { id: 'joinville', name: 'Joinville', state: 'Santa Catarina', uf: 'SC', image: joinville.url, description: 'Conheça as paisagens da cidade, seus jardins e a vista panorâmica do Mirante de Joinville.' },
  { id: 'porto-alegre', name: 'Porto Alegre', state: 'Rio Grande do Sul', uf: 'RS', image: portoAlegre.url, description: 'Um pôr do sol na Orla do Guaíba e um passeio pelo Parque Farroupilha para guardar na memória.' },
  { id: 'foz', name: 'Foz do Iguaçu', state: 'Paraná', uf: 'PR', image: foz.url, description: 'Sinta a força das Cataratas do Iguaçu e explore a natureza do Parque Nacional.' },
];
export const states = ['Todos', 'Paraná', 'Santa Catarina', 'Rio Grande do Sul', 'São Paulo', 'Rio de Janeiro'];
export const cities = destinations.map(d => d.name);
export interface TravelOffer { id: number; origin: string; destination: string; price: number }
// Demonstrative, editable values supplied in the brief. Not live fares or inventory.
export const offers: TravelOffer[] = [
  { id: 1, origin: 'Curitiba', destination: 'Florianópolis', price: 69.90 },
  { id: 2, origin: 'Florianópolis', destination: 'Curitiba', price: 74.90 },
  { id: 3, origin: 'Curitiba', destination: 'Balneário Camboriú', price: 49.90 },
  { id: 4, origin: 'Balneário Camboriú', destination: 'Curitiba', price: 54.90 },
  { id: 5, origin: 'São Paulo', destination: 'Rio de Janeiro', price: 89.90 },
  { id: 6, origin: 'Rio de Janeiro', destination: 'São Paulo', price: 84.90 },
  { id: 7, origin: 'Curitiba', destination: 'Joinville', price: 39.90 },
  { id: 8, origin: 'Joinville', destination: 'Curitiba', price: 44.90 },
  { id: 9, origin: 'Florianópolis', destination: 'Porto Alegre', price: 69.90 },
  { id: 10, origin: 'Porto Alegre', destination: 'Florianópolis', price: 74.90 },
  { id: 11, origin: 'Curitiba', destination: 'Foz do Iguaçu', price: 99.90 },
  { id: 12, origin: 'São Paulo', destination: 'Curitiba', price: 89.90 },
];
export const categories = [
  { name: 'Convencional', tag: 'O essencial para viajar', image: convencional.url, text: 'Uma opção prática para quem busca uma viagem simples e confortável.' },
  { name: 'Executivo', tag: 'Mais espaço, mais conforto', image: executivo.url, text: 'Uma experiência de viagem com mais espaço e poltronas confortáveis.' },
  { name: 'Semi-leito', tag: 'Relaxe durante o caminho', image: semiLeito.url, text: 'Poltronas com maior reclinação para descansar ao longo do trajeto.' },
  { name: 'Leito', tag: 'Seu descanso em primeiro lugar', image: leito.url, text: 'Uma proposta de conforto ampliado para aproveitar a viagem descansando.' },
];
export const faqs = [
  { question: 'Como solicitar uma passagem?', answer: 'Selecione a origem, o destino, a data e as quantidades no formulário. Consulte o preço demonstrativo e use “Solicitar pelo WhatsApp”. Quando o atendimento estiver configurado, a mensagem será aberta para você revisar e enviar.' },
  { question: 'Como consultar os preços?', answer: 'Escolha uma das rotas apresentadas e consulte as ofertas. Todos os valores exibidos são demonstrativos: preços finais, horários e disponibilidade devem ser confirmados com o atendimento.' },
  { question: 'Como funciona o atendimento?', answer: 'A solicitação de informações será realizada pelo WhatsApp. O canal está em preparação e aparecerá como disponível assim que o número oficial for configurado. Não há prazo de resposta confirmado.' },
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
  const promotionalPrice = price === undefined ? undefined : discountedPrice(price);
  const formattedDate = data.date.split('-').reverse().join('/');
  return `Olá! Gostaria de solicitar informações sobre uma passagem da Expresso do Sul.\n\nOrigem: ${data.origin}\nDestino: ${data.destination}\nData da viagem: ${formattedDate}\nQuantidade de passagens: ${data.tickets}\nQuantidade de passageiros: ${data.passengers}\nPreço demonstrativo: ${price === undefined ? 'A consultar' : `${money(promotionalPrice!)} por passagem (10% de desconto; preço anterior ${money(price)})`}\n\nGostaria de confirmar disponibilidade e valores.`;
}
export function whatsappUrl(message: string, number = WHATSAPP_NUMBER) {
  if (!/^\d{10,15}$/.test(number)) return null;
  const validMessage = z.string().trim().min(1).max(2000).parse(message);
  return `https://wa.me/${number}?text=${encodeURIComponent(validMessage)}`;
}
export function pageMeta(title: string, description: string) {
  return { meta: [{ title: `${title} | Expresso do Sul` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Expresso do Sul` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
