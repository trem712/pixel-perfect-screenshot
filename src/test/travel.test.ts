import { describe, expect, it } from 'vitest';
import { bookingSchema, filterDestinations, findOffer, offers, localToday, whatsappMessage, whatsappUrl } from '@/lib/travel';
const valid = { origin: 'Curitiba', destination: 'Florianópolis', date: '2099-06-12', tickets: 2, passengers: 2 };
describe('Regras de consulta de viagens', () => {
  it('impede datas passadas', () => { expect(bookingSchema('2026-12-22').safeParse({ ...valid, date: '2026-12-21' }).success).toBe(false); });
  it('permite a data de hoje', () => { expect(bookingSchema('2026-12-22').safeParse({ ...valid, date: '2026-12-22' }).success).toBe(true); });
  it('valida campos obrigatórios e cidades', () => { expect(bookingSchema().safeParse({ ...valid, origin: '' }).success).toBe(false); });
  it('impede origem e destino iguais', () => { expect(bookingSchema().safeParse({ ...valid, destination: 'Curitiba' }).success).toBe(false); });
  it('valida quantidades positivas e inteiras', () => { expect(bookingSchema().safeParse({ ...valid, tickets: 0 }).success).toBe(false); expect(bookingSchema().safeParse({ ...valid, passengers: 1.5 }).success).toBe(false); });
  it('rejeita datas inexistentes', () => { expect(bookingSchema().safeParse({ ...valid, date: '2099-02-30' }).success).toBe(false); });
  it.each([[1,69.9],[2,74.9],[3,49.9],[4,54.9],[5,89.9],[6,84.9],[7,39.9],[8,44.9],[9,69.9],[10,74.9],[11,99.9],[12,89.9]])('mantém preço demonstrativo da rota %i', (id, price) => { expect(offers.find(o => o.id === id)?.price).toBe(price); });
  it('não inventa oferta para rota não listada', () => { expect(findOffer('Joinville', 'São Paulo')).toBeUndefined(); });
  it('filtra destinos por estado', () => { expect(filterDestinations('Santa Catarina').map(d => d.name)).toEqual(['Florianópolis','Balneário Camboriú','Joinville']); expect(filterDestinations('Todos')).toHaveLength(8); });
  it('atendimento indisponível com número vazio ou inválido', () => { expect(whatsappUrl('Olá', '')).toBeNull(); expect(whatsappUrl('Olá', 'numero')).toBeNull(); });
  it('prepara todos os campos sem confirmar a viagem', () => { const text = whatsappMessage(valid); expect(text).toContain('Origem: Curitiba'); expect(text).toContain('Destino: Florianópolis'); expect(text).toContain('Data da viagem: 12/06/2099'); expect(text).toContain('Quantidade de passagens: 2'); expect(text).toContain('Quantidade de passageiros: 2'); expect(text).toContain('69,90'); expect(text).toContain('Gostaria de confirmar disponibilidade e valores.'); });
  it('codifica a mensagem para envio seguro', () => { expect(whatsappUrl('Olá & informações', '5511999999999')).toBe('https://wa.me/5511999999999?text=Ol%C3%A1%20%26%20informa%C3%A7%C3%B5es'); });
  it('formata a data local sem conversão para UTC', () => { expect(localToday(new Date(2026, 11, 22, 23))).toBe('2026-12-22'); });
});
