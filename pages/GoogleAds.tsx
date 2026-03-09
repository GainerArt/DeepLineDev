import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, CheckCircle } from 'lucide-react';

/**
 * Google Ads Page
 * Design: Modern Professional Red & White
 * - Service details
 * - Benefits and features
 * - Pricing and packages
 * - SEO optimized for "รับยิงแอด Google"
 */
export default function GoogleAds() {
  useSEO({
    title: 'รับยิงแอด Google - Digital Agency | บริการยิงแอด Google Ads ที่มีประสิทธิภาพ',
    description: 'บริการรับยิงแอด Google Ads ที่มีประสิทธิภาพ เพื่อให้ธุรกิจของคุณปรากฏบนหน้าแรก Google ด้วยทีมมืออาชีพ',
    keywords: 'รับยิงแอด Google, Google Ads, ยิงแอด Google, บริการยิงแอด Google',
    canonical: 'https://digital-agency.manus.space/google-ads',
  });

  const benefits = [
    'ปรากฏบนหน้าแรก Google',
    'เพิ่มการเข้าชมเว็บไซต์',
    'ลดต้นทุนต่อการคลิก',
    'เพิ่มการแปลงเป็นลูกค้า',
    'ติดตามผลลัพธ์แบบเรียลไทม์',
    'ปรับปรุง ROI',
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
                รับยิงแอด Google
              </h1>
              <p className="section-subtitle">
                บริการยิงแอด Google Ads ที่มีประสิทธิภาพ เพื่อให้ธุรกิจของคุณปรากฏบนหน้าแรก Google ด้วยทีมมืออาชีพที่มีประสบการณ์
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
                  <div className="text-6xl mb-4">🔍</div>
                  <p className="text-gray-600 font-medium">
                    Google Ads Image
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
            <h2 className="section-title">ประโยชน์ของการยิงแอด Google</h2>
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

      {/* Ad Types Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ประเภทของแอด Google</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Search Ads',
                description: 'แอดที่ปรากฏในผลการค้นหา Google เมื่อผู้ใช้ค้นหาคำสำคัญที่เกี่ยวข้อง',
              },
              {
                title: 'Display Ads',
                description: 'แอดที่ปรากฏบนเว็บไซต์อื่น ๆ ที่เป็นส่วนของ Google Display Network',
              },
              {
                title: 'Shopping Ads',
                description: 'แอดที่แสดงสินค้าของคุณ พร้อมรูปภาพ ราคา และข้อมูลอื่น ๆ',
              },
              {
                title: 'Video Ads',
                description: 'แอดวิดีโอที่ปรากฏบน YouTube และเว็บไซต์อื่น ๆ',
              },
            ].map((adType) => (
              <div key={adType.title} className="p-8 bg-white rounded-lg border border-border hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-foreground mb-3">{adType.title}</h3>
                <p className="text-muted-foreground">{adType.description}</p>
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
              { step: '1', title: 'วิเคราะห์', desc: 'วิเคราะห์ธุรกิจและเป้าหมาย' },
              { step: '2', title: 'วางแผน', desc: 'วางแผนแคมเปญและคำสำคัญ' },
              { step: '3', title: 'ตั้งค่า', desc: 'ตั้งค่าแคมเปญบน Google Ads' },
              { step: '4', title: 'ติดตาม', desc: 'ติดตามและปรับปรุงผลลัพธ์' },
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

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            พร้อมปรากฏบนหน้าแรก Google?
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
