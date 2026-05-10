import partner1 from '../assets/partner-1.png'
import partner2 from '../assets/partner-2.png'
import partner3 from '../assets/partner-3.png'
import partner4 from '../assets/partner-4.png'
import partner5 from '../assets/partner-5.png'

const partners = [partner1, partner2, partner3, partner4, partner5]

export const TrustedBy = () => (
  <section className='landing-trusted'>
    <h2>موثوق به من قبل المؤسسات التعليمية والأكاديميات التالية</h2>
    <div className='landing-trusted__logos'>
      {partners.map((logo, index) => (
        <img key={logo} src={logo} alt={`شعار شريك ${index + 1}`} loading='lazy' />
      ))}
    </div>
  </section>
)
