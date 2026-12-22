import { createFileRoute } from "@tanstack/react-router";
import { z } from 'zod';
import { BookingForm } from '@/components/travel/booking-form';
import { Hero, OffersSection, DestinationsSection, CategoriesSection, BenefitsSection, FaqSection, TravelCta } from '@/components/travel/sections';
import { pageMeta } from '@/lib/travel';
export const Route = createFileRoute("/")({
  validateSearch: z.object({ filtro: z.string().optional() }),
  head: () => pageMeta('Viaje mais longe. Pague menos.', 'Descubra destinos no Sul e Sudeste, consulte preços demonstrativos e planeje sua próxima viagem com a Expresso do Sul.'),
  component: Index,
});
function Index() {
  const { filtro } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <><Hero /><div className="container booking-overlap"><BookingForm /></div><OffersSection /><DestinationsSection filter={filtro ?? 'Todos'} onFilter={value => navigate({ to: '.', search: value === 'Todos' ? {} : { filtro: value }, resetScroll: false })} /><CategoriesSection /><BenefitsSection /><FaqSection /><TravelCta /></>;
}
