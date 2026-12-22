import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, OffersSection, TravelCta } from '@/components/travel/sections';
import { pageMeta } from '@/lib/travel';
export const Route = createFileRoute('/ofertas')({ head: () => pageMeta('Ofertas para sua próxima viagem', 'Explore as 12 rotas com preços demonstrativos da Expresso do Sul. Confirme disponibilidade e valores com o atendimento.'), component: Ofertas });
function Ofertas() { return <><PageIntro label="Ofertas" title="Mais destinos. Mais possibilidades." description="Inspire-se nas rotas e descubra valores demonstrativos para planejar sua próxima viagem." /><OffersSection all /><TravelCta /></>; }
