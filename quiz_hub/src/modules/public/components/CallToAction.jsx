import { Link } from 'react-router-dom'

export const CallToAction = () => (
  <section className='landing-cta'>
    <h2>جاهز للارتقاء بمؤسستك؟</h2>
    <p>انضم إلى مئات الجامعات والمدارس التي تعمل على تحويل استراتيجية التقييم الخاصة بها باستخدام إدو أسيس.</p>

    <div className='landing-cta__actions'>
      <Link to='/register/institution' className='landing-cta__primary'>
        إنشاء حساب للمؤسسة
      </Link>
    </div>
  </section>
)
