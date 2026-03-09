import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, CheckCircle } from 'lucide-react';

/**
 * SEO Page
 * Design: Modern Professional Red & White
 * - Service details
 * - SEO benefits
 * - Process
 * - SEO optimized for "รับทำ SEO"
 */
export default function SEOPage() {
  useSEO({
    title: 'รับทำ SEO - Digital Agency | บริการ SEO ครบครัน เพื่อให้ติดอันดับ Google',
    description: 'บริการรับทำ SEO ครบครัน เพื่อให้เว็บไซต์ของคุณติดอันดับบน Google ด้วยทีมมืออาชีพ',
    keywords: 'SEO, รับทำ SEO, SEO services, SEO optimization, ติดอันดับ Google',
    canonical: 'https://digital-agency.manus.space/seo',
  });

  const seoServices = [
    'วิเคราะห์เว็บไซต์',
    'วิจัยคำสำคัญ',
    'ปรับปรุง On-Page SEO',
    'สร้าง Backlinks',
    'ปรับปรุง Technical SEO',
    'เขียนบทความ SEO',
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
                รับทำ SEO
              </h1>
              <p className="section-subtitle">
                บริการรับทำ SEO ครบครัน เพื่อให้เว็บไซต์ของคุณติดอันดับบน Google ด้วยทีมมืออาชีพที่มีประสบการณ์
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
              <div className="aspect-square bg-gradient-to-br from-green-100 to-green-50 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-gray-600 font-medium">
                    SEO Image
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
            <h2 className="section-title">ประโยชน์ของ SEO</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'เพิ่มการเข้าชมเว็บไซต์',
              'ลดต้นทุนการโฆษณา',
              'สร้างความน่าเชื่อถือ',
              'เพิ่มยอดขาย',
              'ติดตามผลลัพธ์ได้',
              'ยั่งยืนในระยะยาว',
            ].map((benefit) => (
              <div key={benefit} className="flex gap-4 p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <p className="text-foreground font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">บริการ SEO ของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {seoServices.map((service) => (
              <div key={service} className="p-8 bg-white rounded-lg border border-border hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-3">{service}</h3>
                <p className="text-muted-foreground text-sm">
                  บริการนี้จะช่วยให้เว็บไซต์ของคุณมีประสิทธิภาพดีขึ้น
                </p>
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
            <h2 className="section-title">กระบวนการ SEO ของเรา</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'วิเคราะห์', desc: 'วิเคราะห์เว็บไซต์และคู่แข่ง' },
              { step: '2', title: 'วางแผน', desc: 'วางแผน SEO และเลือกคำสำคัญ' },
              { step: '3', title: 'ปรับปรุง', desc: 'ปรับปรุง On-Page และ Technical SEO' },
              { step: '4', title: 'ติดตาม', desc: 'ติดตามผลลัพธ์และรายงาน' },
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

      {/* Timeline Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ระยะเวลาผลลัพธ์</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-8">
            {[
              { month: '1-3 เดือน', result: 'ปรับปรุง On-Page SEO และ Technical SEO' },
              { month: '3-6 เดือน', result: 'เริ่มเห็นผลลัพธ์ในอันดับการค้นหา' },
              { month: '6-12 เดือน', result: 'ติดอันดับหน้าแรก Google สำหรับคำสำคัญหลัก' },
              { month: '12+ เดือน', result: 'ยั่งยืนในอันดับและเพิ่มยอดขาย' },
            ].map((item) => (
              <div key={item.month} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-24">
                  <div className="text-lg font-bold text-primary">{item.month}</div>
                </div>
                <div className="flex-grow p-6 bg-white rounded-lg border-l-4 border-primary">
                  <p className="text-foreground">{item.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            พร้อมติดอันดับ Google?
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
