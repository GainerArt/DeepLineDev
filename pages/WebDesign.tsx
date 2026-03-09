import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, CheckCircle } from 'lucide-react';

/**
 * Web Design Page
 * Design: Modern Professional Red & White
 * - Web design services
 * - Portfolio
 * - Process
 * - SEO optimized
 */
export default function WebDesign() {
  useSEO({
    title: 'ออกแบบเว็บไซต์ - Digital Agency | บริการออกแบบและพัฒนาเว็บไซต์',
    description: 'บริการออกแบบและพัฒนาเว็บไซต์ที่สวยงาม เร็ว และเป็นมิตรกับ SEO',
    keywords: 'ออกแบบเว็บ, web design, web development, เว็บไซต์, responsive design',
    canonical: 'https://digital-agency.manus.space/web-design',
  });

  const services = [
    'ออกแบบ UI/UX',
    'พัฒนาเว็บไซต์',
    'Responsive Design',
    'SEO Optimization',
    'Performance Optimization',
    'E-commerce Development',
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
                ออกแบบเว็บไซต์
              </h1>
              <p className="section-subtitle">
                บริการออกแบบและพัฒนาเว็บไซต์ที่สวยงาม เร็ว และเป็นมิตรกับ SEO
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
              <div className="aspect-square bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🎨</div>
                  <p className="text-gray-600 font-medium">
                    Web Design Image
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

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">บริการของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service} className="flex gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <p className="text-foreground font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ผลงานของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-300 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">💻</div>
                    <p className="text-gray-600 font-medium">Website {item}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    โครงการเว็บไซต์ {item}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    เว็บไซต์ที่ออกแบบและพัฒนาด้วยเทคโนโลยีล่าสุด
                  </p>
                  <a href="#" className="text-primary font-medium hover:text-red-700 transition-colors">
                    ดูรายละเอียด →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">กระบวนการของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'ปรึกษาหารือ', desc: 'เข้าใจความต้องการของคุณ' },
              { step: '2', title: 'ออกแบบ', desc: 'ออกแบบ UI/UX' },
              { step: '3', title: 'พัฒนา', desc: 'พัฒนาเว็บไซต์' },
              { step: '4', title: 'ส่งมอบ', desc: 'ทดสอบและส่งมอบ' },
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

      {/* Technology Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">เทคโนโลยีที่เราใช้</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              'React',
              'Vue.js',
              'Node.js',
              'PHP',
              'MySQL',
              'MongoDB',
              'AWS',
              'Docker',
            ].map((tech) => (
              <div key={tech} className="p-6 bg-white rounded-lg border border-border text-center hover:shadow-md transition-shadow">
                <p className="font-semibold text-foreground">{tech}</p>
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '10,000',
                features: ['หน้าเดียว', 'ออกแบบพื้นฐาน', 'Responsive Design', 'ส่งมอบ 2 สัปดาห์'],
              },
              {
                name: 'Professional',
                price: '25,000',
                features: ['5 หน้า', 'ออกแบบมืออาชีพ', 'SEO Optimization', 'ส่งมอบ 1 เดือน'],
                popular: true,
              },
              {
                name: 'Enterprise',
                price: '50,000',
                features: ['หลายหน้า', 'E-commerce', 'Performance Optimization', 'ส่งมอบ 2 เดือน'],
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
            พร้อมสร้างเว็บไซต์ของคุณ?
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
