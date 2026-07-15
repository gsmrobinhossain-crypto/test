import Link from 'next/link';
import { db } from '@/db';
import { pricingPlans } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const dynamic = 'force-dynamic';

export default async function PricingPage() {
  const plans = await db
    .select()
    .from(pricingPlans)
    .where(eq(pricingPlans.isActive, true));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-slate-900 to-black">
      {/* Navigation */}
      <nav className="bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-white">
                FRP Zoon
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/" className="text-gray-300 hover:text-white transition">
                Home
              </Link>
              <Link href="/login" className="text-gray-300 hover:text-white transition">
                Login
              </Link>
              <Link
                href="/register"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-400">
            Choose the plan that fits your needs. All plans include full access to our services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => {
            const features = JSON.parse(plan.features) as string[];
            const price = (plan.price / 100).toFixed(2);

            return (
              <div
                key={plan.id}
                className={`relative bg-white/10 backdrop-blur-lg border ${
                  plan.popular ? 'border-blue-500' : 'border-white/20'
                } rounded-2xl p-8 ${plan.popular ? 'ring-2 ring-blue-500' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-white">${price}</span>
                  </div>
                  <p className="text-gray-400 mt-2">{plan.credits} Credits</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`block text-center py-3 rounded-lg font-semibold transition ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            );
          })}
        </div>

        <div className="bg-green-500/20 border border-green-500/50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">🎉 New User Bonus</h2>
          <p className="text-gray-300 mb-4">
            Sign up now and receive <span className="text-green-400 font-bold">10 FREE credits</span> to get started!
          </p>
          <Link
            href="/register"
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Claim Your Free Credits
          </Link>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-2">How do credits work?</h4>
              <p className="text-gray-400">
                Each service requires 1 credit. Credits never expire and can be used anytime for any supported service.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-2">What devices are supported?</h4>
              <p className="text-gray-400">
                We support 500+ Xiaomi, Redmi, and POCO models. Our database is constantly updated with new devices.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-2">How long does it take?</h4>
              <p className="text-gray-400">
                Most services are completed instantly. Some complex operations may take a few minutes.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6">
              <h4 className="text-lg font-semibold text-white mb-2">What if it doesn't work?</h4>
              <p className="text-gray-400">
                We have a 99.9% success rate. If a service fails, your credits are automatically refunded.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
