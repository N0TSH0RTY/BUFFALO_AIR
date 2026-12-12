
import { useState } from 'react';
import './App.css';

interface Aircraft {
  id: number;
  registration: string;
  model: string;
  flightHours: number;
  maintenanceDue: number;
}

const initialAircraft: Aircraft[] = [
  { id: 1, registration: 'DEMO-01', model: 'Douglas DC-3', flightHours: 2450, maintenanceDue: 2500 },
  { id: 2, registration: 'DEMO-02', model: 'Curtiss C-46', flightHours: 1800, maintenanceDue: 2000 },
  { id: 3, registration: 'DEMO-03', model: 'Lockheed L-188 Electra', flightHours: 3100, maintenanceDue: 3100 },
  { id: 4, registration: 'DEMO-04', model: 'Boeing 737-300', flightHours: 4200, maintenanceDue: 4500 },
];

function getStatus(aircraft: Aircraft) {
  const remaining = aircraft.maintenanceDue - aircraft.flightHours;

  if (remaining <= 0) return 'Maintenance Due';
  if (remaining <= 50) return 'Due Soon';
  return 'Normal';
}

function App() {
  const [aircraft, setAircraft] = useState<Aircraft[]>(() => {
    const saved = localStorage.getItem('aircraft');
    return saved ? JSON.parse(saved) : initialAircraft;
  });

  const [selectedId, setSelectedId] = useState(1);
  const [hours, setHours] = useState('');
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  function addHours() {
    const addedHours = Number(hours);

    if (!Number.isFinite(addedHours) || addedHours <= 0) {
      setMessage('Please enter a valid number of flight hours.');
      return;
    }

    const updated = aircraft.map((plane) =>
      plane.id === selectedId
        ? { ...plane, flightHours: plane.flightHours + addedHours }
        : plane
    );

    setAircraft(updated);
    localStorage.setItem('aircraft', JSON.stringify(updated));
    setHours('');
    setMessage('Flight hours updated successfully.');
  }

  const filteredAircraft = aircraft.filter((plane) =>
    `${plane.registration} ${plane.model}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Aircraft Fleet & Maintenance Tracker</h1>
        <p>Employer-Targeted Portfolio | Buffalo Airways</p>
      </header>

      <div className="dashboard">
        <div className="card">
          <h2>Total Aircraft</h2>
          <strong>{aircraft.length}</strong>
        </div>

        <div className="card normal">
          <h2>Normal</h2>
          <strong>
            {aircraft.filter((p) => getStatus(p) === 'Normal').length}
          </strong>
        </div>

        <div className="card warning">
          <h2>Due Soon</h2>
          <strong>
            {aircraft.filter((p) => getStatus(p) === 'Due Soon').length}
          </strong>
        </div>

        <div className="card danger">
          <h2>Maintenance Due</h2>
          <strong>
            {aircraft.filter((p) => getStatus(p) === 'Maintenance Due').length}
          </strong>
        </div>
      </div>

      <section>
        <h2>Aircraft Fleet</h2>

        <input
          type="text"
          placeholder="Search aircraft..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Registration</th>
                <th>Aircraft</th>
                <th>Flight Hours</th>
                <th>Maintenance At</th>
                <th>Hours Remaining</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAircraft.map((plane) => (
                <tr key={plane.id}>
                  <td>{plane.registration}</td>
                  <td>{plane.model}</td>
                  <td>{plane.flightHours.toFixed(1)}</td>
                  <td>{plane.maintenanceDue}</td>
                  <td>
                    {(plane.maintenanceDue - plane.flightHours).toFixed(1)}
                  </td>
                  <td>
                    <span className={
                      getStatus(plane) === 'Normal'
                        ? 'status normal'
                        : getStatus(plane) === 'Due Soon'
                        ? 'status warning'
                        : 'status danger'
                    }>
                      {getStatus(plane)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Update Flight Hours</h2>

        <div className="form">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
          >
            {aircraft.map((plane) => (
              <option key={plane.id} value={plane.id}>
                {plane.registration} - {plane.model}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            step="0.1"
            placeholder="Additional flight hours"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />

          <button onClick={addHours}>Update Hours</button>
        </div>

        <p>{message}</p>
      </section>

      <footer>
        Developed by Henri Elvy | Educational demonstration using fictional
        aircraft records. Not intended for operational aviation use.
      </footer>
    </div>
  );
}

export default App;
