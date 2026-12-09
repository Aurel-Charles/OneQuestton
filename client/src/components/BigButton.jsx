import { useState } from "react"
import { pressButton } from "../api/questionApi"

export default function BigButton() {
    const [isPending, setisPending] = useState(false)

    async function handlePress() {
        try {
            setisPending(true)
            await pressButton()
        } catch (error) {
            console.error(error)
        } finally{
            setisPending(false)
        }
    }
        

    return (
        <button className="text-white font-bold font-ticket tracking-widest bg-red-600 hover:bg-red-500 rounded-full h-40 w-40 active:scale-95 active:translate-y-1 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition" onClick={handlePress} disabled={isPending} >
            {isPending ? "..." : "PRESS"}
        </button>
    )
}