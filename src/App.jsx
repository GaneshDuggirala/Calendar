import "./App.css"
import { useState } from "react"
import dayjs from "dayjs"
import Calendar from "./Calendar"
import events from "./events"

function App() {
  const [currentMonth, setCurrentMonth] = useState(dayjs())

  return (
    <div className="app">
      <Calendar
        currentMonth={currentMonth}
        setCurrentMonth={setCurrentMonth}
        events={events}
      />
    </div>
  )
}

export default App
