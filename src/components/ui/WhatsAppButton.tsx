'use client';

export default function WhatsAppButton() {
  const phoneNumber = '254700000000'; // TODO: replace with real business number
  const message = encodeURIComponent("Hi, I'm interested in BF Suma products");

  return (
    <button
      onClick={() => window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank')}
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg animate-pulse-ring transition-transform hover:scale-110"
      style={{ width: 52, height: 52 }}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.55 1.36 5.09L2 22l5.16-1.45c1.47.8 3.12 1.22 4.88 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.13c-1.56 0-3.08-.43-4.41-1.24l-.32-.18-3.06.86.81-2.99-.21-.31a8.06 8.06 0 0 1-1.27-4.36c0-4.47 3.64-8.11 8.12-8.11 4.47 0 8.11 3.64 8.11 8.11 0 4.48-3.64 8.22-8.13 8.22z" />
      </svg>
    </button>
  );
}
