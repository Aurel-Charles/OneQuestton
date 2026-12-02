import QuestionTicket from './components/QuestionTicket'
import useCurrentQuestion from './hooks/useCurrentQuestion'

function App() {
  const question = useCurrentQuestion()

  return (
    <main className="flex min-h-screen flex-col items-center bg-neutral-900 pt-16">
      {/* Fente de l'imprimante */}
      <div className="relative z-10 h-4 w-96 rounded-full bg-neutral-700 shadow-lg shadow-black/50" />

      {/* Le ticket "sort" de la fente : overflow-hidden cache la partie encore dans l'imprimante */}
      <div className="-mt-2 overflow-hidden px-4 pb-8">
        <QuestionTicket key={question} title={import.meta.env.VITE_APP_TITLE} question={question} />
      </div>
    </main>
  )
}

export default App
