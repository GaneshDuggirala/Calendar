import dayjs from "dayjs";

export default function Calendar({ currentMonth, setCurrentMonth, events }) {
  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");
  const startDate = startOfMonth.startOf("week");
  const endDate = endOfMonth.endOf("week");

  const days = [];
  let date = startDate;

  while (date.isBefore(endDate)) {
    days.push(date);
    date = date.add(1, "day");
  }

  const monthEvents = events.filter((e) =>
    dayjs(e.date).isSame(currentMonth, "month")
  );

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button
          onClick={() => setCurrentMonth(currentMonth.subtract(1, "month"))}
        >
          ◀
        </button>
        <h2>{currentMonth.format("MMMM YYYY")}</h2>
        <button onClick={() => setCurrentMonth(currentMonth.add(1, "month"))}>
          ▶
        </button>
      </div>

      <div className="weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      <div className="grid">
        {days.map((day) => {
          const dayEvents = monthEvents.filter((e) =>
            dayjs(e.date).isSame(day, "day")
          );

          return (
            <div
              key={day.format("DD-MM")}
              className={`cell 
                ${day.isSame(dayjs(), "day") ? "today" : ""} 
                ${day.month() !== currentMonth.month() ? "disabled" : ""}`}
            >
              <div className="date">{day.date()}</div>

              {dayEvents.map((event, i) => (
                <div
                  key={i}
                  className="event"
                  style={{ background: event.color }}
                >
                  {event.title}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
