const TICKER_ITEMS = [
  'ESP32',
  'STM32',
  'EMBEDDED C / C++',
  'I²C · SPI · UART',
  'PCB FAULT DIAGNOSIS',
  'OSCILLOSCOPE',
  'KICAD',
  'RASPBERRY PI',
  'RTOS CONCEPTS',
  'TINYML',
]

export function MarqueeRule() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      aria-hidden="true"
      className="border-b border-[#2E1D1B] bg-[#231615] py-3 overflow-hidden select-none"
    >
      <div className="animate-lab-marquee flex items-center gap-8 font-mono text-xs uppercase tracking-[0.22em] text-[#C8B8AA]">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#C97A4B]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}

