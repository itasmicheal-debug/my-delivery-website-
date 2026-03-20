import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const StatusTimeline = ({ history }) => {
  if (!history || history.length === 0) return <p className="empty-state">No shipment history yet.</p>;

  return (
    <div className="timeline-container">
      {history.slice().reverse().map((item, idx) => (
        <div key={idx} className="timeline-item">
          <div className="timeline-marker">
            {idx === 0 ? <CheckCircle2 size={24} color="var(--primary)" /> : <Circle size={16} color="var(--text-muted)" />}
            {idx !== history.length - 1 && <div className="timeline-line"></div>}
          </div>
          <div className="timeline-content">
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-status">{item.status}</div>
            <div className="timeline-location">{item.location}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatusTimeline;
