import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, CheckCircle } from 'lucide-react';

/**
 * Hosting/Domain Page
 * Design: Modern Professional Red & White
 * - Hosting and domain services
 * - Features and benefits
 * - Pricing
 * - SEO optimized
 */
export default function HostingDomain() {
  useSEO({
    title: 'เช่าโฮส จดโดเมนเนม - Digital Agency | บริการเช่าโฮสติ้งและจดทะเบียนโดเมน',
    description: 'บริการเช่าโฮสติ้งและจดทะเบียนโดเมนเนม ที่ราคาถูก เร็ว และมีความปลอดภัยสูง',
    keywords: 'เช่าโฮส, hosting, โดเมน, domain, จดโดเมน',
    canonical: 'https://digital-agency.manus.space/hosting-domain',
  });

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
                เช่าโฮส จดโดเมนเนม
              </h1>
              <p className="section-subtitle">
                บริการเช่าโฮสติ้งและจดทะเบียนโดเมนเนม ที่ราคาถูก เร็ว และมีความปลอดภัยสูง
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
              <div className="aspect-square bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌐</div>
                  <p className="text-gray-600 font-medium">
                    Hosting/Domain Image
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

      {/* Hosting Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">แพ็คเกจโฮสติ้ง</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Shared Hosting',
                price: '99',
                period: '/เดือน',
                features: [
                  'พื้นที่ 10 GB',
                  'Bandwidth ไม่จำกัด',
                  'Email ไม่จำกัด',
                  'SSL Certificate ฟรี',
                  'Support 24/7',
                ],
              },
              {
                name: 'VPS Hosting',
                price: '299',
                period: '/เดือน',
                features: [
                  'พื้นที่ 50 GB',
                  'Bandwidth ไม่จำกัด',
                  'RAM 2 GB',
                  'CPU 2 Core',
                  'Support 24/7',
                ],
                popular: true,
              },
              {
                name: 'Dedicated Server',
                price: '999',
                period: '/เดือน',
                features: [
                  'พื้นที่ 500 GB',
                  'Bandwidth ไม่จำกัด',
                  'RAM 16 GB',
                  'CPU 8 Core',
                  'Support 24/7',
                ],
              },
            ].map((pkg) => (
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
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${pkg.popular ? 'text-white' : 'text-primary'}`}>
                    ฿{pkg.price}
                  </span>
                  <span className="text-sm">{pkg.period}</span>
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

      {/* Domain Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">บริการจดโดเมน</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {[
              { ext: '.com', price: '199', desc: 'โดเมนทั่วไปที่นิยมใช้มากที่สุด' },
              { ext: '.co.th', price: '149', desc: 'โดเมนของประเทศไทย' },
              { ext: '.net', price: '199', desc: 'โดเมนสำหรับเครือข่าย' },
              { ext: '.org', price: '179', desc: 'โดเมนสำหรับองค์กร' },
              { ext: '.biz', price: '179', desc: 'โดเมนสำหรับธุรกิจ' },
              { ext: '.info', price: '159', desc: 'โดเมนสำหรับข้อมูล' },
            ].map((domain) => (
              <div
                key={domain.ext}
                className="flex items-center justify-between p-6 bg-white rounded-lg border border-border hover:shadow-md transition-shadow"
              >
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{domain.ext}</h3>
                  <p className="text-sm text-muted-foreground">{domain.desc}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">฿{domain.price}</div>
                  <div className="text-xs text-muted-foreground">/ปี</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ข้อดีของบริการเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              'ราคาถูก',
              'ความเร็วสูง',
              'ความปลอดภัยสูง',
              'Support 24/7',
              'Backup ทุกวัน',
              'SSL Certificate ฟรี',
              'ย้ายโดเมนฟรี',
              'ไม่มีค่าติดตั้ง',
            ].map((feature) => (
              <div key={feature} className="flex gap-4 p-6 bg-gray-50 rounded-lg">
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <p className="text-foreground font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            พร้อมเริ่มต้นเว็บไซต์ของคุณ?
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
