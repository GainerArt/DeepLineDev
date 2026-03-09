import { useSEO } from '@/hooks/useSEO';

/**
 * Policy Page
 * Design: Modern Professional Red & White
 * - Company responsibility policy
 * - Terms and conditions
 * - Privacy policy
 * - SEO optimized
 */
export default function Policy() {
  useSEO({
    title: 'นโยบายความรับผิดชอบต่อลูกค้า - Digital Agency',
    description: 'นโยบายความรับผิดชอบต่อลูกค้า ข้อตกลงและเงื่อนไข นโยบายความเป็นส่วนตัว',
    keywords: 'นโยบาย, ความรับผิดชอบ, ข้อตกลง, ความเป็นส่วนตัว',
    canonical: 'https://digital-agency.manus.space/policy',
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white via-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="red-accent-line mx-auto mb-4 flex justify-center"></div>
            <h1 className="section-title">นโยบายความรับผิดชอบต่อลูกค้า</h1>
            <p className="section-subtitle max-w-2xl mx-auto">
              เรามีความรับผิดชอบต่อลูกค้าของเรา และมุ่งมั่นให้บริการที่ดีที่สุด
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Company Responsibility */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">ความรับผิดชอบของบริษัท</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Digital Agency มีความรับผิดชอบต่อลูกค้าของเราในการให้บริการที่มีคุณภาพสูง ตรงตามเวลา และตามข้อตกลงที่ได้กำหนดไว้
              </p>
              <p>
                เรามุ่งมั่นที่จะ:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>ให้บริการที่มีคุณภาพสูง</li>
                <li>ตรงตามเวลาที่กำหนด</li>
                <li>ให้ผลลัพธ์ที่ดีที่สุด</li>
                <li>ติดต่อสื่อสารอย่างชัดเจน</li>
                <li>รักษาความลับของลูกค้า</li>
                <li>ให้บริการ Support 24/7</li>
              </ul>
            </div>
          </div>

          {/* Service Terms */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">ข้อตกลงการให้บริการ</h2>
            <div className="space-y-4 text-muted-foreground">
              <h3 className="text-lg font-semibold text-foreground">ระยะเวลาสัญญา</h3>
              <p>
                ระยะเวลาสัญญาขึ้นอยู่กับประเภทของบริการ โดยทั่วไป 1-3 เดือน สามารถปรับแต่งได้ตามความต้องการของลูกค้า
              </p>

              <h3 className="text-lg font-semibold text-foreground mt-6">การชำระเงิน</h3>
              <p>
                ลูกค้าจะต้องชำระเงินตามข้อตกลงที่ได้กำหนดไว้ ก่อนหรือหลังการให้บริการ ขึ้นอยู่กับประเภทของบริการ
              </p>

              <h3 className="text-lg font-semibold text-foreground mt-6">การยกเลิกสัญญา</h3>
              <p>
                ลูกค้าสามารถยกเลิกสัญญาได้ตามเงื่อนไขที่ได้กำหนดไว้ในสัญญา โดยต้องแจ้งให้บริษัททราบล่วงหน้า 7 วัน
              </p>
            </div>
          </div>

          {/* Liability */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">ความรับผิดชอบด้านการสูญหาย</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Digital Agency มีความรับผิดชอบต่อความเสียหายที่เกิดจากการให้บริการของเรา ตามที่กำหนดไว้ในสัญญา
              </p>
              <p>
                อย่างไรก็ตาม บริษัทไม่มีความรับผิดชอบต่อ:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>ความเสียหายที่ไม่สามารถคาดการณ์ได้</li>
                <li>ความเสียหายที่เกิดจากการใช้งานที่ไม่ถูกต้อง</li>
                <li>ความเสียหายที่เกิดจากการกระทำของบุคคลที่สาม</li>
              </ul>
            </div>
          </div>

          {/* Privacy */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">นโยบายความเป็นส่วนตัว</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Digital Agency มีความรับผิดชอบในการรักษาความเป็นส่วนตัวของลูกค้า เรากำหนดนโยบายความเป็นส่วนตัวที่เข้มงวด
              </p>
              <p>
                เราจะไม่เปิดเผยข้อมูลส่วนตัวของลูกค้าให้กับบุคคลที่สาม ยกเว้นในกรณีที่มีการอนุญาตจากลูกค้า
              </p>

              <h3 className="text-lg font-semibold text-foreground mt-6">การใช้ข้อมูล</h3>
              <p>
                เราใช้ข้อมูลของลูกค้าเพื่อให้บริการที่ดีขึ้น และติดต่อสื่อสารกับลูกค้า
              </p>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">สิทธิ์ทรัพย์สินทางปัญญา</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                ผลงานที่ Digital Agency สร้างขึ้นให้กับลูกค้า จะเป็นของลูกค้า เรามีสิทธิ์ในการใช้ผลงานเพื่อการศึกษาและพัฒนา
              </p>
              <p>
                ลูกค้าจะต้องไม่นำผลงานของบริษัทไปใช้เพื่อวัตถุประสงค์อื่น นอกจากการใช้งานตามที่ได้กำหนดไว้ในสัญญา
              </p>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="mb-16">
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">การแก้ไขข้อพิพาท</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                ในกรณีที่มีข้อพิพาทระหว่าง Digital Agency และลูกค้า เราจะพยายามแก้ไขโดยการสื่อสารและเจรจาอย่างสันติ
              </p>
              <p>
                หากไม่สามารถแก้ไขได้ เราจะส่งเรื่องไปยังการอนุญาโตตุลาการตามกฎหมายของประเทศไทย
              </p>
            </div>
          </div>

          {/* Modification */}
          <div>
            <div className="red-accent-line mb-4"></div>
            <h2 className="text-2xl font-bold text-foreground mb-6">การแก้ไขนโยบาย</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Digital Agency มีสิทธิ์ในการแก้ไขนโยบายนี้ได้ตลอดเวลา โดยจะแจ้งให้ลูกค้าทราบล่วงหน้า
              </p>
              <p>
                การใช้บริการของเราต่อไปหลังจากการแก้ไขนโยบาย ถือว่าลูกค้ายอมรับนโยบายที่แก้ไขแล้ว
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            อัปเดตล่าสุด: มีนาคม 2026
          </p>
        </div>
      </section>
    </div>
  );
}
