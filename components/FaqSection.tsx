export type Faq = { question: string; answer: string };

export default function FaqSection({ title, questions }: { title: string; questions: readonly Faq[] }) {
  return (
    <section className="container-page section-y" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">Questions &amp; answers</p>
        <h2 id="faq-heading" className="mt-3 text-display-md">{title}</h2>
        <div className="faq-list mt-7">
          {questions.map(q => (
            <details key={q.question}>
              <summary>{q.question}</summary>
              <p>{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
