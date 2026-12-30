import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Footprints,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import Navbar from '../../components/layout/Navbar'
import Footer from '../../components/layout/Footer'
import useAuth from '../../hooks/useAuth'
import {
  isNonEmpty,
  isValidEmail,
  isValidPassword,
} from '../../utils/validators'
import { ROUTES } from '../../routes/routePaths'

const INITIAL_LOGIN = {
  email: '',
  password: '',
  rememberMe: true,
}

const INITIAL_REGISTER = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
}

const MEMBER_PERKS = [
  'Faster checkout with saved delivery details',
  'Sync your wishlist & shopping cart across visits',
  'Track every order from workshop to doorstep',
  'Early access to seasonal sales & limited releases',
]

export default function AuthPage({ defaultMode = 'login' }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, register } = useAuth()

  const mode =
    location.pathname === ROUTES.REGISTER
      ? 'register'
      : location.pathname === ROUTES.LOGIN
        ? 'login'
        : defaultMode

  const [loginData, setLoginData] = useState(INITIAL_LOGIN)
  const [registerData, setRegisterData] = useState(INITIAL_REGISTER)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [forgotSent, setForgotSent] = useState(false)

  const switchMode = (nextMode) => {
    setErrors({})
    setStatusMessage('')
    setForgotSent(false)
    setShowPassword(false)
    setShowConfirmPassword(false)
    navigate(nextMode === 'register' ? ROUTES.REGISTER : ROUTES.LOGIN, {
      replace: true,
    })
  }

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target
    setLoginData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (forgotSent) setForgotSent(false)
  }

  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target
    setRegisterData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateLogin = () => {
    const nextErrors = {}
    if (!isValidEmail(loginData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!isValidPassword(loginData.password, 6)) {
      nextErrors.password = 'Password must be at least 6 characters long.'
    }
    return nextErrors
  }

  const validateRegister = () => {
    const nextErrors = {}
    if (!isNonEmpty(registerData.name) || registerData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).'
    }
    if (!isValidEmail(registerData.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!isValidPassword(registerData.password, 8)) {
      nextErrors.password = 'Password must be at least 8 characters long.'
    } else if (!/(?=.*[A-Za-z])(?=.*\d)/.test(registerData.password)) {
      nextErrors.password = 'Include at least one letter and one number.'
    }
    if (registerData.confirmPassword !== registerData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }
    if (!registerData.acceptTerms) {
      nextErrors.acceptTerms = 'Please accept the terms to create an account.'
    }
    return nextErrors
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateLogin()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    const email = loginData.email.trim().toLowerCase()
    const derivedName = email.split('@')[0].replace(/[._-]+/g, ' ')
    const formattedName = derivedName.replace(/\b\w/g, (c) => c.toUpperCase())

    login({
      name: formattedName,
      email,
      role: 'user',
    })
    setStatusMessage(`Welcome back, ${formattedName}! Redirecting you now...`)
    const destination = location.state?.from?.pathname || ROUTES.HOME
    window.setTimeout(() => navigate(destination), 700)
  }

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateRegister()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    const cleanName = registerData.name.trim()
    const cleanEmail = registerData.email.trim().toLowerCase()

    register({
      name: cleanName,
      email: cleanEmail,
    })
    setStatusMessage(`Account created for ${cleanName}! Redirecting you now...`)
    window.setTimeout(() => navigate(ROUTES.HOME), 700)
  }

  const handleForgotPassword = () => {
    if (!isValidEmail(loginData.email)) {
      setErrors((prev) => ({
        ...prev,
        email: 'Enter your email above to receive a password reset link.',
      }))
      return
    }
    setForgotSent(true)
  }

  const isLogin = mode === 'login'

  return (
    <div className="min-h-screen flex flex-col bg-light-grey text-dark-black">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-xl shadow-royal-blue/10 lg:grid-cols-12">
            {/* Left Editorial Brand Panel */}
            <aside className="relative flex flex-col justify-between overflow-hidden bg-royal-blue p-8 text-white sm:p-10 lg:col-span-5">
              <img
                src="/images/banners/hero-footwear.jpg"
                alt="Footwear World collection"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-royal-blue-dark/95 via-royal-blue/90 to-royal-blue/75" />

              <div className="relative">
                <Link
                  to={ROUTES.HOME}
                  className="inline-flex items-center gap-2.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-golden text-royal-blue">
                    <Footprints className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <div className="leading-none">
                    <span className="block font-display text-lg font-bold tracking-wider text-white">
                      FOOTWEAR
                    </span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-golden">
                      World
                    </span>
                  </div>
                </Link>

                <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-golden/40 bg-royal-blue-dark/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-golden">
                  <Sparkles className="h-3.5 w-3.5" />
                  Member Access
                </p>

                <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  {isLogin ? (
                    <>
                      Welcome Back to{' '}
                      <span className="text-golden">Style &amp; Comfort</span>
                    </>
                  ) : (
                    <>
                      Join <span className="text-golden">Footwear World</span>{' '}
                      Today
                    </>
                  )}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {isLogin
                    ? 'Sign in to manage your orders, access your saved wishlist, and enjoy effortless checkout.'
                    : 'Create your free account to unlock personalized picks, express checkout, and member-only offers.'}
                </p>

                <ul className="mt-8 space-y-3">
                  {MEMBER_PERKS.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm text-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-golden" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-10 flex items-center gap-2.5 border-t border-white/15 pt-5 text-xs text-white/75">
                <ShieldCheck className="h-4 w-4 shrink-0 text-golden" />
                <span>
                  Demo authentication mode — connect a backend API before
                  production deployment.
                </span>
              </div>
            </aside>

            {/* Right Form Panel */}
            <section className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              {/* Mode Switch Tabs */}
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="mx-auto mb-8 grid max-w-sm grid-cols-2 rounded-full bg-light-grey p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isLogin}
                  onClick={() => switchMode('login')}
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${isLogin
                    ? 'bg-royal-blue text-white shadow-sm'
                    : 'text-royal-blue hover:text-golden-dark'
                    }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isLogin}
                  onClick={() => switchMode('register')}
                  className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${!isLogin
                    ? 'bg-royal-blue text-white shadow-sm'
                    : 'text-royal-blue hover:text-golden-dark'
                    }`}
                >
                  Register
                </button>
              </div>

              {statusMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              <AnimatePresence mode="wait">
                {isLogin ? (
                  <motion.form
                    key="login-form"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleLoginSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-royal-blue">
                        Sign In to Your Account
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Enter your email and password to continue shopping.
                      </p>
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="login-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="login-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={loginData.email}
                          onChange={handleLoginChange}
                          placeholder="you@example.com"
                          className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-4 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <label
                        htmlFor="login-password"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                      >
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="login-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          placeholder="Enter your password"
                          className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-11 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.password
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={
                            showPassword ? 'Hide password' : 'Show password'
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 transition-colors hover:text-royal-blue"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Remember + Forgot */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-gray-600">
                        <input
                          type="checkbox"
                          name="rememberMe"
                          checked={loginData.rememberMe}
                          onChange={handleLoginChange}
                          className="h-4 w-4 rounded border-gray-300 accent-royal-blue"
                        />
                        <span>Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="font-semibold text-royal-blue transition-colors hover:text-golden-dark"
                      >
                        Forgot password?
                      </button>
                    </div>

                    {forgotSent && (
                      <p className="rounded-xl border border-golden/40 bg-golden/10 px-4 py-2.5 text-xs font-medium text-royal-blue">
                        Password reset instructions would be sent to{' '}
                        <strong>{loginData.email}</strong> once email service is
                        connected.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-golden hover:text-royal-blue"
                    >
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <p className="pt-2 text-center text-sm text-gray-600">
                      New to Footwear World?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('register')}
                        className="font-semibold text-royal-blue transition-colors hover:text-golden-dark"
                      >
                        Create an account
                      </button>
                    </p>
                  </motion.form>
                ) : (
                  <motion.form
                    key="register-form"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleRegisterSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-royal-blue">
                        Create Your Account
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        Join in under a minute and start shopping smarter.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="register-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="register-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={registerData.name}
                          onChange={handleRegisterChange}
                          placeholder="e.g. Jordan Taylor"
                          className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-4 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.name
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="register-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="register-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={registerData.email}
                          onChange={handleRegisterChange}
                          placeholder="you@example.com"
                          className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-4 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-gray-200 focus:border-royal-blue'
                            }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Password + Confirm */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="register-password"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          Password *
                        </label>
                        <div className="relative">
                          <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                          <input
                            id="register-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={registerData.password}
                            onChange={handleRegisterChange}
                            placeholder="8+ chars & number"
                            className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-10 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.password
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-gray-200 focus:border-royal-blue'
                              }`}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword ? 'Hide password' : 'Show password'
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 transition-colors hover:text-royal-blue"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        {errors.password && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.password}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="register-confirm"
                          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-royal-blue"
                        >
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                          <input
                            id="register-confirm"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            value={registerData.confirmPassword}
                            onChange={handleRegisterChange}
                            placeholder="Re-enter password"
                            className={`w-full rounded-xl border bg-light-grey py-3 pl-11 pr-10 text-sm text-dark-black placeholder:text-gray-400 transition-colors focus:bg-white focus:outline-none ${errors.confirmPassword
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-gray-200 focus:border-royal-blue'
                              }`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword((prev) => !prev)
                            }
                            aria-label={
                              showConfirmPassword
                                ? 'Hide confirm password'
                                : 'Show confirm password'
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 transition-colors hover:text-royal-blue"
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="mt-1.5 text-xs font-medium text-red-600">
                            {errors.confirmPassword}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="text-[11px] text-gray-500">
                      Password requirement: at least 8 characters including a
                      letter and a number.
                    </p>

                    {/* Terms */}
                    <div>
                      <label className="inline-flex cursor-pointer items-start gap-2 text-xs text-gray-600 sm:text-sm">
                        <input
                          type="checkbox"
                          name="acceptTerms"
                          checked={registerData.acceptTerms}
                          onChange={handleRegisterChange}
                          className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-royal-blue"
                        />
                        <span>
                          I agree to the{' '}
                          <Link
                            to={ROUTES.CONTACT}
                            className="font-semibold text-royal-blue hover:text-golden-dark"
                          >
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link
                            to={ROUTES.ABOUT}
                            className="font-semibold text-royal-blue hover:text-golden-dark"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>
                      {errors.acceptTerms && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.acceptTerms}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-blue px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-golden hover:text-royal-blue"
                    >
                      <span>Create Account</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <p className="pt-2 text-center text-sm text-gray-600">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="font-semibold text-royal-blue transition-colors hover:text-golden-dark"
                      >
                        Sign in here
                      </button>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Subtle Admin Link */}
              <div className="mt-8 border-t border-gray-100 pt-5 text-center text-xs text-gray-500">
                Store administrator?{' '}
                <Link
                  to={ROUTES.ADMIN_LOGIN}
                  className="font-semibold text-royal-blue transition-colors hover:text-golden-dark"
                >
                  Sign in to Admin Portal
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
