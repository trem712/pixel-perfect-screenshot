import { createFileRoute } from '@tanstack/react-router';
import { CheckCircle2, Star } from 'lucide-react';
import { PageIntro } from '@/components/travel/sections';
import { pageMeta } from '@/lib/travel';

const reviews = [
  { name: 'Lucas Henrique Costa', rating: 5, comment: 'Viagem excelente! Tudo muito bem organizado, ônibus confortável e atendimento de qualidade. Pretendo viajar novamente com a Expresso do Sul!' },
  { name: 'Juliana Beatriz Almeida', rating: 5, comment: 'Adorei a experiência! A viagem foi tranquila, os lugares visitados eram lindos e a organização fez toda a diferença. Super recomendo!' },
  { name: 'Rafael Augusto Pereira', rating: 5, comment: 'Uma ótima experiência do início ao fim. Gostei bastante do conforto do ônibus e da atenção durante toda a viagem. Com certeza voltarei!' },
  { name: 'Camila Rodrigues Santos', rating: 4, comment: 'Gostei bastante da viagem! O ônibus era confortável e os destinos eram muito bonitos. Tivemos um pequeno atraso na saída, mas no geral foi uma experiência muito boa. Recomendo!' },
];

export const Route = createFileRoute('/avaliacoes')({
  head: () => pageMeta('Avaliações de clientes', 'Confira as experiências compartilhadas por clientes da Expresso do Sul.'),
  component: Avaliacoes,
});

function Avaliacoes() {
  return <>
    <PageIntro label="Avaliações" title="A experiência de quem viaja com a gente" description="Confira o que nossos clientes compartilham sobre suas viagens com a Expresso do Sul." />
    <section className="container section-space">
      <div className="reviews-summary">
        <div><strong>4,8/5</strong><p>Média das avaliações compartilhadas</p></div>
        <div><div className="reviews-summary-stars" aria-label="Média de 4,8 de 5 estrelas">★★★★★</div><p>Com base em {reviews.length} avaliações</p></div>
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => <article className="review-card" key={review.name}>
          <div className="review-stars" aria-label={`${review.rating} de 5 estrelas`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
          <h2>{review.name}</h2>
          <p>{review.comment}</p>
          <div className="review-footer"><span className="review-verified"><CheckCircle2 size={14} /> Avaliação de cliente</span><span>{review.rating}/5</span></div>
        </article>)}
      </div>
    </section>
  </>;
}
