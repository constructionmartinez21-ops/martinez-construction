import EstimateForm from '../components/EstimateForm';

export default function EstimateRequestPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-martinez-charcoal to-martinez-charcoal/90 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Request a <span className="text-martinez-gold">Free Estimate</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Fill out the form below and we'll get back to you within 24 hours
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <EstimateForm />
          </div>
        </div>
      </section>
    </div>
  );
}
