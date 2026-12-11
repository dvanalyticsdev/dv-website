import { DATA_PROGRAM_OPTIONS, FDE_BATCH_TARGET } from '../../data/batchSchedule';
import './BatchDateTicker.css';

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
});
const dates = [
  ...Object.values(DATA_PROGRAM_OPTIONS).map(program => ({
    name: program.label, start: new Date(program.startDateIso),
  })),
  { name: 'FDE', start: new Date(FDE_BATCH_TARGET) },
];

export function BatchDateTicker() {
  return (
    <div className="af-date-ticker" role="region" aria-label="Upcoming batch start dates and admissions contact" tabIndex={0}>
      <div className="af-ticker-window">
        {[0, 1].map(copy => (
          <div key={copy} className="af-ticker-group" aria-hidden={copy === 1 || undefined}>
            {dates.map(({ name, start }) => (
              <span key={name}><strong>{name}</strong> batch starts <time dateTime={start.toISOString()}>{dateFormat.format(start)}</time></span>
            ))}
            <span>Free Counselling <a href="tel:+918095881188" tabIndex={copy === 1 ? -1 : undefined}>+91 8095 881 188</a></span>
          </div>
        ))}
      </div>
    </div>
  );
}
