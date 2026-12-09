
import { useState } from 'react'
import BigButton from './components/BigButton'
import QuestionTicket from './components/QuestionTicket'
import useCurrentQuestion from './hooks/useCurrentQuestion'
import { ToggleLeft, ToggleRight } from 'lucide-react';

function App() {
  const [showButton, setShowButton] = useState(false)
  function handleShowButton() {
    setShowButton(!showButton)
  }

  const question = useCurrentQuestion()

  return (
    <main className="flex min-h-screen flex-col items-center bg-neutral-900 pt-16">
      {/* Fente de l'imprimante */}
      <div className="relative z-10 h-4 w-96 rounded-full bg-neutral-700 shadow-lg shadow-black/50" />

      {/* Le ticket "sort" de la fente : overflow-hidden cache la partie encore dans l'imprimante */}
      <div className="-mt-2 overflow-hidden px-4 pb-8">
        <QuestionTicket key={question} title={import.meta.env.VITE_APP_TITLE} question={question} />
      </div>

      <div className='fixed top-4 right-4 text-neutral-400 flex items-center gap-2'>
      <p>Show Button </p>
      <button className={`transition ${showButton ? 'text-green-400' : 'text-neutral-400 hover:text-white'}`} onClick={handleShowButton}>{ showButton ? <ToggleRight /> : <ToggleLeft/> } </button>
      </div>
      {showButton && <BigButton/> }
      
    </main>
  )
}

export default App
