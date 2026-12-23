import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowRightLeft, MapPin, CalendarDays, Ticket, Users, Search, Info, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { bookingSchema, cities, findOffer, localToday, money, discountedPrice, whatsappMessage, whatsappUrl, type Booking } from '@/lib/travel';
import { ContactDialog } from './contact-dialog';

function CitySelect({ label, value, onChange, error }: { label: string; value: string; onChange: (value: string) => void; error?: string }) {
  return <div className="form-field city-field"><label>{label}</label><div className="field-control"><MapPin size={18} /><Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label} aria-invalid={!!error} className="city-select"><SelectValue placeholder="Selecione a cidade" /></SelectTrigger><SelectContent>{cities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}</SelectContent></Select></div>{error && <span className="field-error">{error}</span>}</div>;
}
export function BookingForm({ initialOrigin = '', initialDestination = '' }: { initialOrigin?: string; initialDestination?: string }) {
  const [origin, setOrigin] = useState(cities.includes(initialOrigin) ? initialOrigin : '');
  const [destination, setDestination] = useState(cities.includes(initialDestination) ? initialDestination : '');
  const [date, setDate] = useState('');
  const [tickets, setTickets] = useState(1);
  const [passengers, setPassengers] = useState(1);
  const [today, setToday] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Booking | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => { setToday(localToday()); }, []);
  const selected = findOffer(origin, destination);
  const changed = () => { setResult(null); setErrors({}); };
  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = bookingSchema().safeParse({ origin, destination, date, tickets, passengers });
    if (!parsed.success) { const next: Record<string, string> = {}; parsed.error.issues.forEach(issue => { const key = String(issue.path[0]); if (!next[key]) next[key] = issue.message; }); setErrors(next); setResult(null); return; }
    setErrors({}); setResult(parsed.data);
  }
  function request() {
    if (!result) return;
    const url = whatsappUrl(whatsappMessage(result));
    if (url) window.open(url, '_blank', 'noopener,noreferrer'); else setContactOpen(true);
  }
  return <div className="booking-box" id="consulta"><div className="booking-heading"><span><Ticket size={20} /> Sua próxima viagem começa aqui</span><small>Escolha seu caminho. Nós ajudamos você a planejar.</small></div>
    <form onSubmit={submit} noValidate aria-label="Consultar passagens"><div className="booking-fields">
      <CitySelect label="Cidade de origem" value={origin} onChange={v => { setOrigin(v); changed(); }} {...(errors['origin'] ? { error: errors['origin'] } : {})} />
      <button type="button" className="swap-button" aria-label="Inverter origem e destino" onClick={() => { setOrigin(destination); setDestination(origin); changed(); }}><ArrowRightLeft size={17} /></button>
      <CitySelect label="Cidade de destino" value={destination} onChange={v => { setDestination(v); changed(); }} {...(errors['destination'] ? { error: errors['destination'] } : {})} />
      <div className="form-field"><label htmlFor="travel-date">Data da viagem</label><div className="field-control"><CalendarDays size={18} /><input id="travel-date" type="date" min={today} value={date} onChange={e => { setDate(e.target.value); changed(); }} aria-invalid={!!errors['date']} /></div>{errors['date'] && <span className="field-error">{errors['date']}</span>}</div>
      <div className="form-field quantity"><label htmlFor="tickets">Passagens</label><div className="field-control"><Ticket size={18} /><input id="tickets" type="number" min="1" max="20" value={Number.isNaN(tickets) ? '' : tickets} onChange={e => { setTickets(e.target.valueAsNumber); changed(); }} aria-invalid={!!errors['tickets']} /></div>{errors['tickets'] && <span className="field-error">{errors['tickets']}</span>}</div>
      <div className="form-field quantity"><label htmlFor="passengers">Passageiros</label><div className="field-control"><Users size={18} /><input id="passengers" type="number" min="1" max="20" value={Number.isNaN(passengers) ? '' : passengers} onChange={e => { setPassengers(e.target.valueAsNumber); changed(); }} aria-invalid={!!errors['passengers']} /></div>{errors['passengers'] && <span className="field-error">{errors['passengers']}</span>}</div>
      <Button type="submit" className="btn-red search-button"><Search size={18} /> Consultar ofertas</Button>
    </div>{Object.keys(errors).length > 0 && <p className="form-alert" role="alert">Confira os campos indicados para consultar sua viagem.</p>}
    {!result && <p className="booking-note"><Info size={14} /> {selected ? `Preço demonstrativo: ${money(discountedPrice(selected.price))} com 10% OFF (antes ${money(selected.price)}). Confirme disponibilidade e valores.` : 'Valores demonstrativos. Disponibilidade, horários e tarifas sujeitos à confirmação.'}</p>}
    </form>
    {result && <div className="search-result" role="status"><div><span className="eyebrow">SUA CONSULTA</span><h3>{result.origin} <ArrowRight size={20} /> {result.destination}</h3><p>{result.date.split('-').reverse().join('/')} · {result.tickets} {result.tickets === 1 ? 'passagem' : 'passagens'} · {result.passengers} {result.passengers === 1 ? 'passageiro' : 'passageiros'}</p><small>{selected ? 'Preço demonstrativo por passagem · 10% OFF' : 'Esta rota não possui preço demonstrativo cadastrado.'}</small>{selected && <del className="old-price">{money(selected.price)}</del>}<strong>{selected ? money(discountedPrice(selected.price)) : 'Valor a consultar'}</strong><p className="result-disclaimer">Esta consulta não reserva ou confirma passagens. Consulte disponibilidade e valores finais.</p></div><Button className="btn-red" onClick={request}><MessageCircle size={18} /> Solicitar pelo WhatsApp</Button></div>}
    <ContactDialog open={contactOpen} onOpenChange={setContactOpen} message={result ? whatsappMessage(result) : ''} />
  </div>;
}
