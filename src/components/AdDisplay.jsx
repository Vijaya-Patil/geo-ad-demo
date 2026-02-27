export default function AdDisplay({
  currentAd,
  currentZone,
  vehiclePosition,
}) {
  return (
    <div className="ad-container">
      <h2>In-Cab Ad Display</h2>

      <div className="video-wrapper">
        <video
          key={currentAd}
          src={currentAd}
          autoPlay
          loop
          muted
          playsInline
          className="ad-video"
        />
      </div>

      <div className="info-panel">
        <p><strong>Current Zone:</strong> {currentZone}</p>
        <p>
          <strong>Vehicle Location:</strong><br />
          {vehiclePosition.lat.toFixed(4)},{" "}
          {vehiclePosition.lng.toFixed(4)}
        </p>
        <p><strong>Playing:</strong> {currentAd.replace("/", "")}</p>
      </div>
    </div>
  );
}