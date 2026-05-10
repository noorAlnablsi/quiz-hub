import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'الرئيسية', to: '/' },
  { label: 'الحلول', to: '#' },
  { label: 'خدماتنا', to: '#' },
  { label: 'من نحن ؟', to: '#' },
]

export const Navbar = () => {
  return (
    <header className='landing-navbar'>
      <div className='landing-navbar__brand'>QuizHub</div>

      <nav aria-label='التنقل الرئيسي' className='landing-navbar__links'>
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) => (isActive ? 'landing-navlink active' : 'landing-navlink')}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className='landing-navbar__actions'>
        <Link to='/login' className='landing-primary-button landing-primary-button--nav'>
          تسجيل الدخول
        </Link>
      </div>
    </header>
  )
}
