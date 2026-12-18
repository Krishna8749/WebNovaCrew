/** Line drawing of Rumi Darwaza, the Lucknow gateway: two side towers with domes, a crowned gate and a pointed arch. */
export function RumiDarwaza({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {/* ground */}
      <path d="M1.5 21h21" />
      {/* side towers with small domes and finials */}
      <path d="M3 21V10.5h2V21M19 21V10.5h2V21" />
      <path d="M2.8 10.5Q4 8 5.2 10.5M18.8 10.5Q20 8 21.2 10.5M4 8.7V7.6M20 8.7V7.6" />
      {/* gate body and its curved crown */}
      <path d="M6.5 21V11.5M17.5 21V11.5" />
      <path d="M6.5 11.5Q12 2.5 17.5 11.5" />
      <path d="M12 6.2V4.2M11.2 4.6h1.6" />
      {/* pointed arch opening */}
      <path d="M9.3 21v-5.2q0-2.6 2.7-4.3 2.7 1.7 2.7 4.3V21" />
    </svg>
  );
}
