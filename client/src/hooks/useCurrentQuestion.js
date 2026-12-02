import { useEffect ,useState } from "react";
import { getCurrentQuestion } from "../api/questionApi";

export default function useCurrentQuestion() {
    const base_URL= import.meta.env.VITE_API_URL

    const [question , setQuestion ]= useState("Offline") 

    useEffect(()=> {
        async function fetchData() {
            try {
                const data = await getCurrentQuestion()
                setQuestion(data)
            } catch (error) {
                console.error(error);
            }
        }
    
        const eventSource = new EventSource(`${base_URL}/events`)
        
        eventSource.onopen = () => {
            fetchData()
        }
        eventSource.onmessage  = (event)=> {
            const message = JSON.parse(event.data)
            setQuestion(message.question)
        }

        eventSource.onerror = () => {
            setQuestion("Offline")
        }
        return () => {
            eventSource.close()
        }
    },[base_URL])

    return question
}
