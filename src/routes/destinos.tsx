import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { PageIntro, DestinationsSection, TravelCta } from '@/components/travel/sections';
import { pageMeta } from '@/lib/travel';
export const Route = createFileRoute('/destinos')({ validateSearch: z.object({ filtro: z.string().optional() }), head: () => pageMeta('Conheça destinos incríveis', 'Explore Florianópolis, Curitiba, Balneário Camboriú, Rio de Janeiro, São Paulo, Joinville, Porto Alegre e Foz do Iguaçu.'), component: Destinos });
function Destinos() { const { filtro } = Route.useSearch(); const navigate = Route.useNavigate(); return <><PageIntro label="Destinos" title="O Brasil tem uma história para você." description="Paisagens que surpreendem, cidades que encantam e caminhos que valem a viagem." /><DestinationsSection filter={filtro ?? 'Todos'} onFilter={value => navigate({ to: '.', search: value === 'Todos' ? {} : { filtro: value }, resetScroll: false })} /><TravelCta /></>; }
