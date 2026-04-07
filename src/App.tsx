/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "./components/Hero";
import WhatYouReceive from "./components/WhatYouReceive";
import WhyChoose from "./components/WhyChoose";
import Bonuses from "./components/Bonuses";
import Offer from "./components/Offer";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Guarantee from "./components/Guarantee";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Hero />
      <WhatYouReceive />
      <WhyChoose />
      <Bonuses />
      <Offer />
      <Testimonials />
      <FAQ />
      <Guarantee />
      <Footer />
    </div>
  );
}
