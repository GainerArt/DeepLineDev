import { Link } from 'wouter';
import { Send, Phone, Mail, MapPin } from 'lucide-react';

/**
 * Footer Component
 * Design: Modern Professional Red & White
 * - Contact information
 * - Quick links
 * - Social media links
 */
export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Digital Agency</h3>
            <p className="text-gray-300 text-sm mb-4">
              บริการการตลาดออนไลน์ครบครัน ยิงแอด SEO ถ่ายภาพ วิดีโอ ออกแบบเว็บไซต์
            </p>
            <p className="text-xs text-gray-400">เปิด 24 ชม</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">บริการ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/facebook-ads">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    รับยิงแอด Facebook
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/google-ads">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    รับยิงแอด Google
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/seo">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    รับทำ SEO
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    บริการทั้งหมด
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">บริษัท</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    เกี่ยวกับเรา
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    ติดต่อเรา
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/policy">
                  <a className="text-gray-300 hover:text-primary transition-colors">
                    นโยบายความรับผิดชอบ
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">ติดต่อเรา</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Send size={18} className="text-primary mt-1 flex-shrink-0" />
                <a
                  href="https://t.me/yourtelegramhandle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-primary transition-colors"
                >
                  Telegram
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-primary mt-1 flex-shrink-0" />
                <a href="tel:+66XXXXXXXXX" className="text-gray-300 hover:text-primary transition-colors">
                  +66 XX-XXX-XXXX
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-primary mt-1 flex-shrink-0" />
                <a href="mailto:info@agency.com" className="text-gray-300 hover:text-primary transition-colors">
                  info@agency.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-300">Bangkok, Thailand</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2026 Digital Agency. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">
                Facebook
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
