export default function StaticMap() {
  return (
    <div className="w-full">
      {/* Static Map Image Container */}
      <div className="relative w-full rounded-xl overflow-hidden border-2 border-martinez-gold shadow-gold-glow-soft bg-martinez-light-gray">
        <img
          src="/assets/Screenshot 2026-01-28 144545.png"
          alt="Bell County, Texas service area map showing Killeen, Temple, Harker Heights, Belton, and surrounding areas"
          className="w-full h-auto object-contain"
          loading="lazy"
        />
      </div>

      {/* Map Legend */}
      <div className="mt-6 bg-martinez-white border-2 border-martinez-gold rounded-lg p-6 shadow-gold-glow-soft">
        <h3 className="text-lg font-bold text-martinez-charcoal mb-4">
          Service Area Coverage
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {['Killeen', 'Temple', 'Harker Heights', 'Belton', 'Copperas Cove'].map((city) => (
            <div key={city} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-martinez-gold border-2 border-martinez-charcoal"></div>
              <span className="text-sm text-martinez-charcoal font-medium">{city}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-martinez-charcoal/70 leading-relaxed">
          We proudly serve all of Bell County and surrounding areas. Contact us for service availability in your location.
        </p>
      </div>
    </div>
  );
}
