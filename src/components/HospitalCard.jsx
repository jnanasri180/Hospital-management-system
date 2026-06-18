export default function HospitalCard({ hospital }) {
  return (
    <div className="hospital-card">
      <h3>{hospital.name}</h3>
      <p>{hospital.location}</p>

      <div>
        <span>Distance: {hospital.distance}</span>
      </div>

      <div>
        <span>Waiting: {hospital.waitingTime}</span>
      </div>

      <button>
        Book Appointment
      </button>
    </div>
  );
}