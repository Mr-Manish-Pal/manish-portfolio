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
      className="border-b border-[#F2C8D2]/15 bg-[#3D0B17] py-3 overflow-hidden select-none"
    >
      <div className="animate-zine-marquee flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-[#E6C6CE]">
        {repeated.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#E85D7D]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
