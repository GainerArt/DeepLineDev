import { useSEO } from '@/hooks/useSEO';
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react';

/**
 * Contact Page
 * Design: Modern Professional Red & White
 * - Contact form
 * - Contact information
 * - Hours of operation
 * - SEO optimized
 */
export default function Contact() {
  useSEO({
    title: 'ติดต่อเรา - Digital Agency | ติดต่อบริการการตลาดออนไลน์',
    description: 'ติดต่อ Digital Agency ผ่าน Telegram, Phone, Email หรือแบบฟอร์มติดต่อ เปิด 24 ชม',
    keywords: 'ติดต่อเรา, contact, Telegram, phone, email',
    canonical: 'https://digital-agency.manus.space/contact',
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h1 className="section-title">ติดต่อเรา</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              เราเปิด 24 ชม เพื่อให้บริการและตอบคำถามของคุณ
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="red-accent-line mb-4"></div>
              <h2 className="text-2xl font-bold text-foreground mb-8">ช่องทางติดต่อ</h2>

              <div className="space-y-6">
                {/* Telegram */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600">
                      <Send size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Telegram</h3>
                    <a
                      href="https://t.me/yourtelegramhandle"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-red-700 transition-colors font-medium"
                    >
                      @yourtelegramhandle
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">ตอบสนองเร็ว ทีมสนับสนุน 24 ชม</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-green-100 text-green-600">
                      <Phone size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">โทรศัพท์</h3>
                    <a
                      href="tel:+66XXXXXXXXX"
                      className="text-primary hover:text-red-700 transition-colors font-medium"
                    >
                      +66 XX-XXX-XXXX
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">เวลาทำการ 09:00 - 18:00</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-red-100 text-red-600">
                      <Mail size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">อีเมล</h3>
                    <a
                      href="mailto:info@agency.com"
                      className="text-primary hover:text-red-700 transition-colors font-medium"
                    >
                      info@agency.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">ตอบสนองภายใน 24 ชม</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-orange-100 text-orange-600">
                      <MapPin size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">ที่อยู่</h3>
                    <p className="text-muted-foreground">
                      Bangkok, Thailand
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">สำนักงานใจกลางกรุงเทพ</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-purple-100 text-purple-600">
                      <Clock size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">เวลาทำการ</h3>
                    <p className="text-muted-foreground">เปิด 24 ชม ทุกวัน</p>
                    <p className="text-sm text-muted-foreground mt-1">ทีมสนับสนุน Telegram ตลอดเวลา</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="red-accent-line mb-4"></div>
              <h2 className="text-2xl font-bold text-foreground mb-8">ส่งข้อความถึงเรา</h2>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    ชื่อของคุณ
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="ชื่อของคุณ"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    อีเมล
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="อีเมลของคุณ"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    เบอร์โทรศัพท์
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="เบอร์โทรศัพท์ของคุณ"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    หัวข้อ
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="หัวข้อของข้อความ"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    ข้อความ
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="ข้อความของคุณ"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  ส่งข้อความ
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">ตำแหน่งของเรา</h2>
          </div>

          <div className="w-full h-96 bg-gray-300 rounded-lg overflow-hidden shadow-lg">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-200">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-gray-600 font-medium">Google Map Placeholder</p>
                <p className="text-sm text-gray-500 mt-2">ขนาด: Full Width x 400px</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h2 className="section-title">คำถามที่พบบ่อย</h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {[
              {
                q: 'ช่วงเวลาตอบสนองเร็วที่สุดคืออะไร?',
                a: 'ผ่าน Telegram เราตอบสนองภายใน 1 ชม ทั้งวัน 24 ชม',
              },
              {
                q: 'ค่าปรึกษาฟรีหรือไม่?',
                a: 'ใช่ ค่าปรึกษาฟรี 100% เพื่อให้เราเข้าใจความต้องการของคุณ',
              },
              {
                q: 'ทำสัญญาระยะเวลาเท่าไหร่?',
                a: 'ขึ้นอยู่กับบริการ โดยทั่วไป 1-3 เดือน สามารถปรับแต่งได้',
              },
              {
                q: 'มีการรับประกันผลลัพธ์หรือไม่?',
                a: 'เรามุ่งมั่นให้ผลลัพธ์ที่ดีที่สุด แต่ผลลัพธ์ขึ้นอยู่กับหลายปัจจัย',
              },
            ].map((faq, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-lg border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-3">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
