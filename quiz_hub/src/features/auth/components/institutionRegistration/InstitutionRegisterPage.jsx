import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { registerInstitutionRequest } from '../../api/authApi'
import panelStep1 from '../../assets/institution-register/panel-step1.png'
import panelStep2 from '../../assets/institution-register/panel-step2.png'
import screenStep3 from '../../assets/institution-register/screen-step3.png'
import './institutionRegister.css'

const organizationTypeOptions = [
  { value: 'university', label: 'University' },
  { value: 'college', label: 'College' },
  { value: 'school', label: 'School' },
  { value: 'training_center', label: 'Training Center' },
  { value: 'academy', label: 'Academy' },
  { value: 'online_platform', label: 'Online Platform' },
  { value: 'company', label: 'Company' },
  { value: 'corporate_training', label: 'Corporate Training' },
  { value: 'government', label: 'Government' },
  { value: 'certification_body', label: 'Certification Body' },
  { value: 'testing_center', label: 'Testing Center' },
  { value: 'other', label: 'Other' },
]

const Stepper = ({ step }) => (
  <div className='inst-stepper' aria-label='مؤشر الخطوات'>
    <span className={step >= 1 ? 'active' : ''} />
    <span className={step >= 2 ? 'active' : ''} />
    <span className={step >= 3 ? 'active' : ''} />
  </div>
)

const PasswordField = ({ id, label, value, onChange }) => {
  const [visible, setVisible] = useState(false)

  return (
    <div className='inst-field'>
      <label htmlFor={id}>{label}</label>
      <div className='inst-input inst-input--with-icon'>
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          required
          dir='ltr'
        />
        <button
          type='button'
          className='inst-eye'
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          onClick={() => setVisible((v) => !v)}
        >
          👁
        </button>
      </div>
    </div>
  )
}

const RightPanel = ({ step }) => {
  const data = useMemo(() => {
    if (step === 1) {
      return {
        image: panelStep1,
        title: 'أنشئ اختباراتك\nبسهولة.',
      }
    }
    if (step === 2) {
      return {
        image: panelStep2,
        title: 'راقبها ببيئة آمنة\nوذكية.',
      }
    }
    return {
      image: screenStep3,
      title: 'احصل على نتائج\nوتحليلات واضحة.',
    }
  }, [step])

  return (
    <aside className='inst-panel' aria-label='لوحة تعريفية'>
      <img className='inst-panel__img' src={data.image} alt='' />
      <div className='inst-panel__overlay'>
        <h2>
          {data.title.split('\n').map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </h2>
        <div className='inst-panel__proof'>
          <span className='inst-panel__count'>+12,000</span>
          <span>متعلم</span>
          <span className='inst-panel__join'>انضموا إلينا</span>
          <div className='inst-panel__avatars' aria-hidden='true'>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </aside>
  )
}

export const InstitutionRegisterPage = () => {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // const [email, setEmail] = useState('dr.smith@university.edu')
  // const [phone, setPhone] = useState('0987654321')
  const [email, setEmail] = useState('')
const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [type, setType] = useState('')
  const [name, setName] = useState('')
  const [responsiblePersonName, setResponsiblePersonName] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [shortDescription, setShortDescription] = useState('')

  const onNext = (event) => {
    event.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('كلمة المرور يجب ألا تقل عن 8 أحرف.')
      return
    }
    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.')
      return
    }

    setStep(2)
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerInstitutionRequest({
        name,
        type,
        country,
        city,
        email,
        password,
        phone,
        responsible_person_name: responsiblePersonName,
        short_description: shortDescription,
      })

      setStep(3)
    } catch (err) {
      const backendMessage = err?.response?.data?.message
      setError(backendMessage ?? 'تعذر إنشاء الحساب. يرجى المحاولة مرة أخرى.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='inst-page' dir='rtl'>
      <header className='inst-top'>
        <span className='inst-brand'>QuizHub</span>
        <span className='inst-breadcrumb'>ملاك الأكاديمي</span>
      </header>

      <main className='inst-shell'>
        <section className='inst-card' aria-label='نموذج تسجيل المؤسسة'>
          <Stepper step={step} />

          {step === 1 && (
            <form className='inst-form' onSubmit={onNext}>
              <h1>أهلاً بك</h1>
              <p className='inst-subtitle'>املأ بيانات حسابك لتصل الى لوحة التحكم</p>

              <div className='inst-field'>
                <label htmlFor='email'>البريد الإلكتروني</label>
                <div className='inst-input'>
                  <input
  id='email'
  type='email'
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder='dr.smith@university.edu'
  required
  dir='ltr'
/>
                </div>
              </div>

              <div className='inst-field'>
                <label htmlFor='phone'>رقم التواصل</label>
                <div className='inst-input'>
                <input
  id='phone'
  type='tel'
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  placeholder='0987654321'
  required
  dir='ltr'
/>
                </div>
              </div>

              <PasswordField
                id='password'
                label='اختر كلمة سر'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <PasswordField
                id='confirm'
                label='تأكيد كلمة المرور'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              {error && (
                <p className='inst-error' role='alert'>
                  {error}
                </p>
              )}

              <p className='inst-login-hint'>
                لديك حساب بالفعل؟ <Link to='/login'>تسجيل دخول</Link>
              </p>

              <button type='submit' className='inst-primary'>
                التالي
              </button>
            </form>
          )}

          {step === 2 && (
            <form className='inst-form' onSubmit={onSubmit}>
              <div className='inst-field'>
                <label htmlFor='type'>نوع المؤسسة</label>
                <div className='inst-input inst-input--select'>
                  <select id='type' value={type} onChange={(e) => setType(e.target.value)} required>
                    <option value='' disabled>
                      اختر نوع المؤسسة
                    </option>
                    {organizationTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className='inst-field'>
                <label htmlFor='orgName'>اسم المؤسسة</label>
                <div className='inst-input'>
                  <input id='orgName' value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
              </div>

              <div className='inst-field'>
                <label htmlFor='responsible'>اسم مدير المؤسسة</label>
                <div className='inst-input'>
                  <input
                    id='responsible'
                    value={responsiblePersonName}
                    onChange={(e) => setResponsiblePersonName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className='inst-row'>
                <div className='inst-field'>
                  <label htmlFor='country'>الدولة</label>
                  <div className='inst-input inst-input--select'>
                    <select id='country' value={country} onChange={(e) => setCountry(e.target.value)} required>
                      <option value='' disabled>
                        اختر
                      </option>
                      <option value='Syria'>سوريا</option>
                      <option value='Jordan'>الأردن</option>
                      <option value='UAE'>الإمارات</option>
                    </select>
                  </div>
                </div>

                <div className='inst-field'>
                  <label htmlFor='city'>المدينة</label>
                  <div className='inst-input inst-input--select'>
                    <select id='city' value={city} onChange={(e) => setCity(e.target.value)} required>
                      <option value='' disabled>
                        اختر
                      </option>
                      <option value='Damascus'>دمشق</option>
                      <option value='Aleppo'>حلب</option>
                      <option value='Homs'>حمص</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className='inst-field'>
                <label htmlFor='desc'>وصف مختصر</label>
                <div className='inst-input'>
                  <input id='desc' value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} required />
                </div>
              </div>

              {error && (
                <p className='inst-error' role='alert'>
                  {error}
                </p>
              )}

              <button type='submit' className='inst-primary' disabled={loading}>
                {loading ? 'جارٍ الإنشاء...' : 'إنشاء حساب'}
              </button>
            </form>
          )}

          {step === 3 && (
            <div className='inst-success' aria-label='تم إنشاء الحساب'>
              <div className='inst-success__qr' aria-hidden='true' />
              <p className='inst-success__title'>تم إنشاء حسابك بنجاح !</p>
            </div>
          )}
        </section>

        <RightPanel step={step} />
      </main>
    </div>
  )
}

