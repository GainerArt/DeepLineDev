import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, CheckCircle } from 'lucide-react';

/**
 * Facebook Ads Page
 * Design: Modern Professional Red & White
 * - Service details
 * - Benefits and features
 * - Pricing and packages
 * - SEO optimized for "รับยิงแอด Facebook"
 */
export default function FacebookAds() {
  useSEO({
    title: 'รับยิงแอด Facebook - Digital Agency | บริการยิงแอด Facebook ที่มีประสิทธิภาพ',
    description: 'บริการรับยิงแอด Facebook ที่มีประสิทธิภาพ เพื่อเพิ่มยอดขายและแบรนด์อวเรนเนส ด้วยทีมมืออาชีพ',
    keywords: 'รับยิงแอด Facebook, Facebook Ads, ยิงแอด Facebook, บริการยิงแอด',
    canonical: 'https://digital-agency.manus.space/facebook-ads',
  });

  const benefits = [
    'เพิ่มยอดขายและรายได้',
    'ขยายกลุ่มเป้าหมาย',
    'สร้างแบรนด์อวเรนเนส',
    'ลดต้นทุนการโฆษณา',
    'ปรับปรุง ROI',
    'ติดตามผลลัพธ์แบบเรียลไทม์',
  ];

  const packages = [
    {
      name: 'Starter',
      price: '5,000',
      description: 'สำหรับธุรกิจเริ่มต้น',
      features: [
        'ตั้งค่าแคมเปญ',
        'ออกแบบโฆษณา',
        'ติดตามผลลัพธ์ 7 วัน',
      ],
    },
    {
      name: 'Professional',
      price: '10,000',
      description: 'สำหรับธุรกิจที่ต้องการการเติบโต',
      features: [
        'ตั้งค่าแคมเปญขั้นสูง',
        'ออกแบบโฆษณาหลายแบบ',
        'ติดตามผลลัพธ์ 30 วัน',
        'รายงานประจำสัปดาห์',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'สำหรับธุรกิจขนาดใหญ่',
      features: [
        'ตั้งค่าแคมเปญแบบเต็มรูปแบบ',
        'ออกแบบโฆษณาแบบมืออาชีพ',
        'ติดตามผลลัพธ์ต่อเนื่อง',
        'รายงานประจำวัน',
        'ปรึกษาหารือตามต้องการ',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <div className="red-accent-line"></div>
              <h1 className="section-title mb-6">
                รับยิงแอด Facebook
              </h1>
              <p className="section-subtitle">
                บริการยิงแอด Facebook ที่มีประสิทธิภาพ เพื่อเพิ่มยอดขายและแบรนด์อวเรนเนส ด้วยทีมมืออาชีพที่มีประสบการณ์
              </p>
              <a
                href="https://t.me/yourtelegramhandle"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                ติดต่อเรา
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Right: Image Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-gray-600 font-medium">
                    Facebook Ads Image
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    ขนาด: 600x600px
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ประโยชน์ของการยิงแอด Facebook</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <p className="text-foreground font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">กระบวนการของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'วิเคราะห์', desc: 'วิเคราะห์ธุรกิจและกลุ่มเป้าหมาย' },
              { step: '2', title: 'ออกแบบ', desc: 'ออกแบบโฆษณาที่น่าสนใจ' },
              { step: '3', title: 'ตั้งค่า', desc: 'ตั้งค่าแคมเปญและเป้าหมาย' },
              { step: '4', title: 'ติดตาม', desc: 'ติดตามผลลัพธ์และปรับปรุง' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">แพ็คเกจของเรา</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              เลือกแพ็คเกจที่เหมาะสมกับความต้องการของธุรกิจของคุณ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-lg p-8 transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-primary text-white shadow-xl scale-105'
                    : 'bg-white border border-border hover:shadow-lg'
                }`}
              >
                {pkg.popular && (
                  <div className="bg-white text-primary px-4 py-2 rounded-full text-sm font-bold w-fit mb-4">
                    ยอดนิยม
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-foreground'}`}>
                  {pkg.name}
                </h3>
                <p className={`mb-4 ${pkg.popular ? 'text-red-100' : 'text-muted-foreground'}`}>
                  {pkg.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${pkg.popular ? 'text-white' : 'text-primary'}`}>
                    ฿{pkg.price}
                  </span>
                  {pkg.price !== 'Custom' && <span className="text-sm">/แคมเปญ</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle size={20} className="flex-shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://t.me/yourtelegramhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3 rounded-lg font-semibold transition-colors ${
                    pkg.popular
                      ? 'bg-white text-primary hover:bg-gray-100'
                      : 'bg-primary text-white hover:bg-red-700'
                  }`}
                >
                  เลือกแพ็คเกจนี้
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            พร้อมเพิ่มยอดขายของคุณ?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี
          </p>
          <a
            href="https://t.me/yourtelegramhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            ติดต่อเรา
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
