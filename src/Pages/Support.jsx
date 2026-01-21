import "./Support.css";

function Support() {
  return (
    <div className="support-page">
      <div className="support-container">
        <h1 className="support-title">Quick help</h1>

        <div className="support-list">
          <div className="support-item">
            <span>Can’t log in to Spotify</span>
            <span className="arrow">›</span>
          </div>

          <div className="support-item">
            <span>Failed payment help</span>
            <span className="arrow">›</span>
          </div>

          <div className="support-item">
            <span>Charged too much</span>
            <span className="arrow">›</span>
          </div>

          <div className="support-item">
            <span>Invite or remove Family plan members</span>
            <span className="arrow">›</span>
          </div>

          <div className="support-item">
            <span>How to change your payment details</span>
            <span className="arrow">›</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;
