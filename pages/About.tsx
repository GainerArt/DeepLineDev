import { useSEO } from '@/hooks/useSEO';
import { ArrowRight } from 'lucide-react';

/**
 * About Page
 * Design: Modern Professional Red & White
 * - Company history
 * - Team information
 * - Mission and values
 * - SEO optimized
 */
export default function About() {
  useSEO({
    title: 'เกี่ยวกับเรา - Digital Agency | บริษัทเอเจนซี่การตลาดออนไลน์ 15 ปี',
    description: 'เรา Digital Agency ดำเนินธุรกิจเอเจนซี่ 15 ปี ให้บริการการตลาดออนไลน์ SEO ยิงแอด ถ่ายภาพ วิดีโอ ออกแบบเว็บไซต์',
    keywords: 'เกี่ยวกับเรา, Digital Agency, เอเจนซี่, การตลาดออนไลน์',
    canonical: 'https://digital-agency.manus.space/about',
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
                เกี่ยวกับเรา
              </h1>
              <p className="section-subtitle">
                Digital Agency ดำเนินธุรกิจเอเจนซี่การตลาดออนไลน์มา 15 ปี ให้บริการการตลาดออนไลน์ครบครัน
              </p>
            </div>

            {/* Right: Image Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏢</div>
                  <p className="text-gray-600 font-medium">
                    Company Image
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

      {/* Company History Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ประวัติบริษัท</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-primary">
              <h3 className="text-xl font-bold text-foreground mb-3">ตั้งตั้งบริษัท (2009)</h3>
              <p className="text-muted-foreground">
                เราเริ่มต้นจากการให้บริการการตลาดออนไลน์แบบเล็ก ๆ สำหรับธุรกิจท้องถิ่น
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-primary">
              <h3 className="text-xl font-bold text-foreground mb-3">ขยายบริการ (2012)</h3>
              <p className="text-muted-foreground">
                เราเริ่มให้บริการ SEO และยิงแอด Facebook Google ให้กับธุรกิจขนาดกลาง
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-primary">
              <h3 className="text-xl font-bold text-foreground mb-3">เพิ่มบริการ (2015)</h3>
              <p className="text-muted-foreground">
                เราเพิ่มบริการถ่ายภาพ วิดีโอ ออกแบบเว็บไซต์ และเช่าโฮส โดเมน
              </p>
            </div>

            <div className="p-8 bg-gray-50 rounded-lg border-l-4 border-primary">
              <h3 className="text-xl font-bold text-foreground mb-3">ปัจจุบัน (2026)</h3>
              <p className="text-muted-foreground">
                เรามีทีมมืออาชีพ 50+ คน ให้บริการแก่ธุรกิจ 500+ ราย ทั่วประเทศไทย
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div>
              <div className="red-accent-line mb-4"></div>
              <h2 className="text-2xl font-bold text-foreground mb-6">พันธกิจของเรา</h2>
              <p className="text-muted-foreground mb-4">
                ให้บริการการตลาดออนไลน์ที่มีคุณภาพสูง เพื่อช่วยให้ธุรกิจของคุณเติบโตและประสบความสำเร็จ
              </p>
              <p className="text-muted-foreground">
                เรามุ่งมั่นที่จะเป็นพันธมิตรที่น่าเชื่อถือและมีประสิทธิภาพในการให้บริการการตลาดออนไลน์
              </p>
            </div>

            {/* Values */}
            <div>
              <div className="red-accent-line mb-4"></div>
              <h2 className="text-2xl font-bold text-foreground mb-6">ค่านิยมของเรา</h2>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground"><strong>ความเป็นมืออาชีพ:</strong> เรามีมาตรฐานสูงในการให้บริการ</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground"><strong>ความเชื่อถือ:</strong> เรามีความสัตย์ต่อลูกค้าของเรา</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <span className="text-muted-foreground"><strong>ความสร้างสรรค์:</strong> เรามีไอเดียใหม่ ๆ เพื่อให้ผลลัพธ์ที่ดี</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ทีมของเรา</h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              ทีมของเรามีผู้เชี่ยวชาญด้านการตลาดออนไลน์ SEO ออกแบบ พัฒนา และอื่น ๆ อีกมากมาย
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'ผู้บริหาร', count: '5', role: 'คน' },
              { name: 'นักการตลาด', count: '15', role: 'คน' },
              { name: 'ออกแบบ/พัฒนา', count: '20', role: 'คน' },
              { name: 'ทีมสนับสนุน', count: '10', role: 'คน' },
            ].map((team) => (
              <div key={team.name} className="p-8 bg-gray-50 rounded-lg text-center border border-border hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-primary mb-2">{team.count}</div>
                <p className="font-semibold text-foreground">{team.name}</p>
                <p className="text-sm text-muted-foreground">{team.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '15+', label: 'ปีประสบการณ์' },
              { number: '500+', label: 'ลูกค้า' },
              { number: '1000+', label: 'โครงการสำเร็จ' },
              { number: '50+', label: 'ทีมงาน' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-red-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
          <h2 className="text-4xl font-bold text-foreground mb-6">
            พร้อมทำงานกับเรา?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            ติดต่อเราวันนี้เพื่อรับคำปรึกษาฟรี
          </p>
          <a
            href="https://t.me/yourtelegramhandle"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-red-700 transition-colors"
          >
            ติดต่อเรา
            <ArrowRight size={20} />
          </a>
        </div>
      </section>
    </div>
  );
}
