import { SectionTitle } from "./SectionTitle";

const moves = [
  {
    src: "/recent-moves/car-with-emptystate.jpg",
    alt: "Zymar car transporter with space ready for your car",
  },
  { src: "/recent-moves/car-loaded.jpg", alt: "Car loaded for transport by the Zymar team" },
  { src: "/recent-moves/bike-pack.jpg", alt: "Bike packed for safe transport by Zymar" },
  { src: "/recent-moves/pre-load-car.jpg", alt: "Car prepared for loading by the Zymar team" },
  { src: "/recent-moves/move-1.png", alt: "Zymar truck at a residential pickup" },
  { src: "/recent-moves/move-2.png", alt: "Boxes packed and loaded inside a Zymar truck" },
  { src: "/recent-moves/move-8.png", alt: "Packed household items staged for placement" },
  { src: "/recent-moves/move-4.png", alt: "Zymar moving truck in transit" },
];

export function Gallery() {
  return (
    <section id="recent-moves" className="move-gallery scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Recent Moves"
          title={<>Real Moves. Real Trust.</>}
          subtitle="Recent moves by the Zymar team — from packing and loading to transit and doorstep delivery."
        />

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-5 sm:mx-0 sm:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:snap-none md:pb-0">
          {moves.map((move) => (
            <figure
              key={move.src}
              className="move-frame group w-[82%] shrink-0 snap-center sm:w-[420px] md:w-auto"
            >
              <div className="move-frame-inner aspect-[4/3] overflow-hidden">
                <img
                  src={move.src}
                  alt={move.alt}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <style>{`
        .no-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
