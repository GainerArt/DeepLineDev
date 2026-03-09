import { useSEO } from '@/hooks/useSEO';
import { ArrowRight, Zap, Target, Smartphone, PenTool, Globe, Camera } from 'lucide-react';
import { Link } from 'wouter';

/**
 * Home Page
 * Design: Modern Professional Red & White
 * - Hero section with asymmetric layout
 * - Service highlights
 * - Call-to-action sections
 * - SEO optimized
 */
export default function Home() {
  useSEO({
    title: 'Digital Agency - บริการการตลาดออนไลน์ | ยิงแอด Facebook Google SEO',
    description: 'บริการการตลาดออนไลน์ครบครัน รับยิงแอด Facebook Google SEO ถ่ายภาพ วิดีโอ ออกแบบเว็บไซต์ เช่าโฮส โดเมนเนม',
    keywords: 'รับยิงแอด, Facebook Ads, Google Ads, SEO, ออกแบบเว็บ, ถ่ายภาพ, วิดีโอ, เว็บไซต์, การตลาดออนไลน์',
    canonical: 'https://digital-agency.manus.space/',
  });

  const services = [
    {
      icon: Target,
      title: 'รับยิงแอด Facebook',
      description: 'ยิงแอด Facebook ที่มีประสิทธิภาพ เพื่อเพิ่มยอดขายและแบรนด์อวเรนเนส',
      href: '/facebook-ads',
    },
    {
      icon: Zap,
      title: 'รับยิงแอด Google',
      description: 'ยิงแอด Google Ads ที่เน้นผลลัพธ์ เพื่อให้ธุรกิจของคุณปรากฏบนหน้าแรก',
      href: '/google-ads',
    },
    {
      icon: Globe,
      title: 'รับทำ SEO',
      description: 'บริการ SEO ครบครัน เพื่อให้เว็บไซต์ของคุณติดอันดับบน Google',
      href: '/seo',
    },
    {
      icon: Camera,
      title: 'ถ่ายภาพ/วิดีโอ',
      description: 'บริการถ่ายภาพและสร้างวิดีโอสำหรับโฆษณา ที่มีคุณภาพสูง',
      href: '/photo-video',
    },
    {
      icon: PenTool,
      title: 'ออกแบบเว็บไซต์',
      description: 'ออกแบบและพัฒนาเว็บไซต์ที่สวยงามและเร็ว',
      href: '/web-design',
    },
    {
      icon: Smartphone,
      title: 'เช่าโฮส/โดเมน',
      description: 'บริการเช่าโฮสติ้ง และจดทะเบียนโดเมนเนม ที่ราคาถูก',
      href: '/hosting-domain',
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
                บริการการตลาดออนไลน์ที่ครบครัน
              </h1>
              <p className="section-subtitle">
                เรามี 15 ปีของประสบการณ์ในการให้บริการการตลาดออนไลน์ ยิงแอด SEO ถ่ายภาพ วิดีโอ และออกแบบเว็บไซต์
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/services">
                  <a className="btn-primary inline-flex items-center justify-center gap-2">
                    ดูบริการทั้งหมด
                    <ArrowRight size={18} />
                  </a>
                </Link>
                <a
                  href="https://t.me/yourtelegramhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  ติดต่อเรา
                </a>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663029880341/Y4LTTpC98QqPrESKEs75cT/hero-digital-agency-CvKXzGeasPKhRznGPG6Q9e.webp"
                alt="Digital Marketing Analytics"
                className="w-full rounded-2xl shadow-lg"
              />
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
            <p className="section-subtitle max-w-2xl mx-auto">
              เรามีบริการการตลาดออนไลน์ที่หลากหลาย เพื่อตอบสนองความต้องการของธุรกิจของคุณ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link key={service.href} href={service.href} className="group p-8 bg-white border border-border rounded-lg hover:shadow-lg transition-all duration-300 hover:border-primary block">
                  <div className="mb-4 p-3 bg-red-50 rounded-lg w-fit group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon size={28} className="text-primary group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    เรียนรู้เพิ่มเติม
                    <ArrowRight size={18} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663029880341/Y4LTTpC98QqPrESKEs75cT/hero-digital-agency-CvKXzGeasPKhRznGPG6Q9e.webp"
                alt="Digital Agency Services"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>

            {/* Right: Content */}
            <div>
              <div className="red-accent-line"></div>
              <h2 className="section-title mb-6">
                ทำไมต้องเลือกเรา?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-white">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      ประสบการณ์ 15 ปี
                    </h3>
                    <p className="text-muted-foreground">
                      เรามีประสบการณ์ยาวนานในการให้บริการการตลาดออนไลน์
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-white">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      ทีมมืออาชีพ
                    </h3>
                    <p className="text-muted-foreground">
                      ทีมของเราประกอบด้วยผู้เชี่ยวชาญด้านการตลาดออนไลน์
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-white">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      ผลลัพธ์ที่ได้
                    </h3>
                    <p className="text-muted-foreground">
                      เรามุ่งเน้นให้ผลลัพธ์ที่ดีที่สุดสำหรับธุรกิจของคุณ
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-white">
                      ✓
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      ราคาที่เหมาะสม
                    </h3>
                    <p className="text-muted-foreground">
                      บริการของเรามีราคาที่เหมาะสมและสามารถปรับแต่งได้
                    </p>
                  </div>
                </div>
              </div>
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
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี
          </p>
          <a
            href="https://t.me/yourtelegramhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-200"
          >
            ติดต่อเรา
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
