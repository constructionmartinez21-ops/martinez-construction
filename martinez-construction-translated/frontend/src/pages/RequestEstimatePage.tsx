import EstimateForm from '../components/EstimateForm';

export default function RequestEstimatePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-martinez-charcoal to-martinez-charcoal/90 text-martinez-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Request a Free Estimate</h1>
          <p className="text-xl md:text-2xl text-martinez-white/90 max-w-3xl mx-auto">
            Tell us about your project and we'll get back to you with a detailed estimate
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-martinez-light-gray pb-32 md:pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <EstimateForm />
        </div>
      </section>
    </div>
  );
}
