import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-grid.png'

export const Hero = () => (
  <section className='landing-hero'>
    <div className='landing-hero__content'>
      <span className='landing-chip'>ميزة المنصة</span>
      <h1>
        اختبارات مرنة،
        <br />
        <span>أمان أفضل</span>
      </h1>
      <p>
        تمكن المؤسسات التعليمية من خلال إنشاء الاختبارات بشكل مرن مع التحليلات العميقة وتوفير
        ميزات الأمان القوية. قم بتبسيط سير العملية التعليمية مع ضمان النزاهة الأكاديمية.
      </p>

      <Link to='/register' className='landing-hero__cta-link'>
        ابدأ الآن !
      </Link>

      <div className='landing-hero__social-proof'>
        <div className='landing-avatars' aria-hidden='true'>
          <span>م</span>
          <span>أ</span>
          <span>س</span>
        </div>
        <p>انضمت إلينا أكثر من 500 مؤسسة حول العالم</p>
      </div>
    </div>

    <div className='landing-hero__image-wrap'>
      <img src={heroImage} alt='صورة توضيحية لاختبار عبر منصة تعليمية' className='landing-hero__image' />
      <aside className='landing-stat-card' aria-label='إحصائية المستفيدين'>
        <strong>2.4M+</strong>
        <span>مستفيد من خدمتنا</span>
      </aside>
    </div>
  </section>
)
