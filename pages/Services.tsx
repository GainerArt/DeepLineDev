import { useSEO } from '@/hooks/useSEO';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

/**
 * Services Page
 * Design: Modern Professional Red & White
 * - All services overview
 * - Service categories
 * - SEO optimized
 */
export default function Services() {
  useSEO({
    title: 'บริการทั้งหมด - Digital Agency | บริการการตลาดออนไลน์ครบครัน',
    description: 'บริการการตลาดออนไลน์ครบครัน รับยิงแอด SEO ถ่ายภาพ วิดีโอ ออกแบบเว็บ เช่าโฮส โดเมน',
    keywords: 'บริการ, การตลาดออนไลน์, ยิงแอด, SEO, ออกแบบเว็บ',
    canonical: 'https://digital-agency.manus.space/services',
  });

  const serviceCategories = [
    {
      title: 'การตลาดออนไลน์',
      services: [
        { name: 'รับยิงแอด Facebook', href: '/facebook-ads' },
        { name: 'รับยิงแอด Google', href: '/google-ads' },
        { name: 'รับทำ SEO', href: '/seo' },
      ],
    },
    {
      title: 'สร้างเนื้อหา',
      services: [
        { name: 'ถ่ายภาพ/วิดีโอ', href: '/photo-video' },
        { name: 'ออกแบบกราฟิก', href: '/photo-video' },
        { name: 'สร้างวิดีโอโฆษณา', href: '/photo-video' },
      ],
    },
    {
      title: 'พัฒนาเว็บไซต์',
      services: [
        { name: 'ออกแบบเว็บไซต์', href: '/web-design' },
        { name: 'พัฒนาเว็บไซต์', href: '/web-design' },
        { name: 'E-commerce Development', href: '/web-design' },
      ],
    },
    {
      title: 'โฮสติ้งและโดเมน',
      services: [
        { name: 'เช่าโฮสติ้ง', href: '/hosting-domain' },
        { name: 'จดโดเมนเนม', href: '/hosting-domain' },
        { name: 'ย้ายโดเมน', href: '/hosting-domain' },
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h1 className="section-title">บริการทั้งหมด</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              เรามีบริการการตลาดออนไลน์ที่หลากหลาย เพื่อตอบสนองความต้องการของธุรกิจของคุณ
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {serviceCategories.map((category) => (
              <div key={category.title}>
                <div className="mb-8">
                  <div className="red-accent-line mb-4"></div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">{category.title}</h2>
                </div>

                <div className="space-y-4">
                  {category.services.map((service) => (
                    <Link key={service.href} href={service.href}>
                      <a className="group flex items-center justify-between p-6 bg-gray-50 rounded-lg hover:bg-primary hover:text-white transition-all duration-300 border border-border hover:border-primary">
                        <span className="font-medium">{service.name}</span>
                        <ArrowRight
                          size={20}
                          className="group-hover:translate-x-2 transition-transform"
                        />
                      </a>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ทำไมต้องเลือกเรา?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'ประสบการณ์ 15 ปี',
                description: 'เรามีประสบการณ์ยาวนานในการให้บริการการตลาดออนไลน์',
              },
              {
                title: 'ทีมมืออาชีพ',
                description: 'ทีมของเราประกอบด้วยผู้เชี่ยวชาญด้านการตลาดออนไลน์',
              },
              {
                title: 'ผลลัพธ์ที่ได้',
                description: 'เรามุ่งเน้นให้ผลลัพธ์ที่ดีที่สุดสำหรับธุรกิจของคุณ',
              },
              {
                title: 'ราคาที่เหมาะสม',
                description: 'บริการของเรามีราคาที่เหมาะสมและสามารถปรับแต่งได้',
              },
              {
                title: 'Support 24/7',
                description: 'เรามีทีมสนับสนุนที่พร้อมช่วยเหลือตลอดเวลา',
              },
              {
                title: 'ความเป็นมืออาชีพ',
                description: 'เรามีมาตรฐานสูงในการให้บริการและคุณภาพ',
              },
            ].map((item) => (
              <div key={item.title} className="p-8 bg-white rounded-lg border border-border hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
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

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: '1',
                  title: 'ปรึกษาหารือ',
                  description: 'เราจะฟังความต้องการและเป้าหมายของธุรกิจของคุณ',
                },
                {
                  step: '2',
                  title: 'วางแผน',
                  description: 'เราจะวางแผนกลยุทธ์ที่เหมาะสมกับธุรกิจของคุณ',
                },
                {
                  step: '3',
                  title: 'ปรับปรุง',
                  description: 'เราจะปรับปรุงและปรับแต่งตามความต้องการของคุณ',
                },
                {
                  step: '4',
                  title: 'ติดตาม',
                  description: 'เราจะติดตามผลลัพธ์และรายงานให้คุณทราบ',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            พร้อมเริ่มต้นการตลาดออนไลน์ของคุณ?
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
