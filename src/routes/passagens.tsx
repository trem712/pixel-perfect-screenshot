import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { BookingForm } from '@/components/travel/booking-form';
import { PageIntro, OffersSection, FaqSection } from '@/components/travel/sections';
import { pageMeta } from '@/lib/travel';
export const Route = createFileRoute('/passagens')({ validateSearch: z.object({ origem: z.string().optional(), destino: z.string().optional() }), head: () => pageMeta('Encontre sua passagem', 'Consulte rotas e preços demonstrativos. Prepare uma solicitação de informações para o atendimento da Expresso do Sul.'), component: Passagens });
function Passagens() { const search = Route.useSearch(); return <><PageIntro label="Passagens" title="Qual é a sua próxima parada?" description="Escolha o caminho, a data e quem vai com você. Vamos começar a planejar." /><div className="container inner-booking"><BookingForm key={`${search.origem ?? ''}-${search.destino ?? ''}`} initialOrigin={search.origem ?? ''} initialDestination={search.destino ?? ''} /></div><OffersSection /><FaqSection /></>; }
