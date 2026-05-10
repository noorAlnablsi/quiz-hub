import securityImage from '../assets/security.png'

export const Features = () => (
  <section className='landing-features'>
    <header>
      <h2>
        أدوات دقيقة
        <br />
        <span>للمعلمين المعاصرين</span>
      </h2>
      <p>تم تصميم كل ميزة لتقليل العبء الإداري وتعزيز التجربة التعليمية.</p>
    </header>

    <div className='landing-features__grid'>
      <article className='feature-card feature-card--gradient'>
        <h3>توليد تلقائي للاختبارات</h3>
        <p>دع الذكاء الاصطناعي يبني اختبارات متوازنة وغير متكررة بناء على أوزان المنهج ومعايير الصعوبة.</p>
        <a href='#'>اقرأ المزيد</a>
      </article>

      <article className='feature-card feature-card--light'>
        <h3>إنشاء بنك الأسئلة</h3>
        <p>نظم أصولك الأكاديمية باستخدام وسم ذكي. قم باستيراد وإدارة آلاف الأسئلة عبر الأقسام بسهولة.</p>
        <div className='feature-pills'>
          <span>استيراد ذكي</span>
          <span>محرك الوسوم</span>
        </div>
      </article>

      <article className='feature-card feature-card--image'>
        <img src={securityImage} alt='صورة خزانة أمان تمثل نزاهة الاختبارات' loading='lazy' />
        <div>
          <h3>جناح النزاهة الأكاديمية</h3>
          <p>مراقبة متقدمة وتتبع سلوكي للأسئلة، وعرض ديناميكي لضمان أعلى معايير أمان الامتحانات.</p>
          <a href='#'>ورقة العمل الأمنية</a>
        </div>
      </article>

      <article className='feature-card feature-card--stats'>
        <h3>تحليلات الطلاب</h3>
        <p>تعمق في مقاييس الأداء مع التحليل النفسي وتتبع تقدم المجموعات.</p>
        <div className='progress-bar' aria-hidden='true'>
          <span />
        </div>
      </article>
    </div>
  </section>
)
