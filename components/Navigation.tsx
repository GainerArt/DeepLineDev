import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, Send } from 'lucide-react';

/**
 * Navigation Component
 * Design: Modern Professional Red & White
 * - Logo on the right
 * - Menu on the left with internal links
 * - Telegram contact button
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'รับยิงแอด Facebook', href: '/facebook-ads' },
    { label: 'รับยิงแอด Google', href: '/google-ads' },
    { label: 'ถ่ายภาพ/วิดีโอ', href: '/photo-video' },
    { label: 'รับทำ SEO', href: '/seo' },
    { label: 'เช่าโฮส/โดเมน', href: '/hosting-domain' },
    { label: 'ออกแบบเว็บ', href: '/web-design' },
    { label: 'บริการทั้งหมด', href: '/services' },
    { label: 'เกี่ยวกับเรา', href: '/about' },
    { label: 'ติดต่อเรา', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.slice(0, 5).map((item) => (
              <Link key={item.href} href={item.href}>
                <a className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200">
                  {item.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Center/Right: Logo */}
          <div className="flex-1 md:flex-none text-center md:text-right">
            <Link href="/">
              <a className="text-2xl font-bold text-primary">
                Digital<span className="text-foreground">Agency</span>
              </a>
            </Link>
          </div>

          {/* Right: Telegram Button + Mobile Menu */}
          <div className="flex items-center gap-4 ml-8">
            <a
              href="https://t.me/yourtelegramhandle"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 btn-primary"
            >
              <Send size={18} />
              Telegram
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-3">
              {menuItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
              <a
                href="https://t.me/yourtelegramhandle"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 btn-primary justify-center mt-4"
              >
                <Send size={18} />
                Telegram
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
