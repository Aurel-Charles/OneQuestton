export default function QuestionTicket({ title, question }) {
  return (
    <article className="ticket-torn animate-print w-80 bg-stone-50 px-6 pt-6 pb-10 font-ticket text-neutral-900 shadow-2xl">
      {/* En-tête */}
      <header className="text-center">
        <h1 className="text-sm font-bold uppercase tracking-[0.3em]">{title}</h1>
        <p className="mt-1 text-xs text-neutral-500">
          {new Date().toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}
        </p>
      </header>

      <hr className="my-4 border-t-2 border-dashed border-neutral-400" />

      {/* Question */}
      <p className="text-xs uppercase tracking-widest text-neutral-500">Question</p>
      <p className="mt-3 text-center text-2xl font-bold leading-snug">{question}</p>

      <hr className="my-4 border-t-2 border-dashed border-neutral-400" />

      {/* Pied de ticket */}
      <footer className="text-center">
        <p className="text-xs uppercase tracking-widest">* À toi de répondre *</p>
        <div className="mx-auto mt-4 h-10 w-48 bg-[repeating-linear-gradient(90deg,#171717_0_2px,transparent_2px_4px,#171717_4px_5px,transparent_5px_8px)]" />
      </footer>
    </article>
  )
}
