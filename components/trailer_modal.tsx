'use client';

export default function TrailerModal({ open, onClose }: any) {
  if (!open) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>❌</button>
        <iframe
          width="100%"
          height="315"
          src="https://www.youtube.com/embed/kP9TfCWaQT4"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
