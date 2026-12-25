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
      className="border-b border-[#9B2442]/15 bg-[#EFE0E5] py-3 overflow-hidden select-none"
    >
      <div className="animate-zine-marquee flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-[#5A313D]">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#9B2442]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
