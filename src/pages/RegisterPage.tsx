import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { AuthRole } from '../types';
import { Seo } from '../components/Seo';
import { useLanguage } from '../context/LanguageContext';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Building,
  ArrowRight,
  Compass,
  Mountain,
  ShieldCheck,
  CheckCircle2,
  Handshake,
  Sparkles,
} from 'lucide-react';

interface RegisterPageProps {
  initialRole?: AuthRole;
  navigate: (path: string) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ initialRole = 'User', navigate }) => {
  const { loginUser, loginOperator, loginBusiness } = useAuth();
  const { t } = useLanguage();

  const [role, setRole] = useState<AuthRole>(initialRole);
  const [name, setName] = useState('');
  const [licenseId, setLicenseId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (password.length < 8) {
      setErrorMessage('პაროლი უნდა შედგებოდეს მინიმუმ 8 სიმბოლოსგან (Password must be at least 8 characters).');
      return;
    }

    setLoading(true);

    try {
      if (role === 'User') {
        const session = await api.userRegister({
          fullName: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        });
        loginUser(session);
        // Direct redirect to tours/marketplace for hikers
        navigate('/tours');
      } else if (role === 'Business') {
        const session = await api.businessRegister({
          companyName: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        });
        loginBusiness(session);
        // Direct redirect to business dashboard
        navigate('/business/dashboard');
      } else {
        const companyName = name.trim();
        const session = await api.operatorRegister({
          companyName,
          email: email.trim().toLowerCase(),
          password,
        });
        loginOperator(session);
        // Direct redirect to operator dashboard
        navigate('/operator/dashboard');
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'რეგისტრაცია ვერ მოხერხდა. შესაძლოა ეს ელ-ფოსტა უკვე დაკავებულია.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-16">
      <Seo
        title={`რეგისტრაცია — ${role === 'User' ? 'მოგზაური (Hiker)' : role === 'Business' ? 'ბიზნესი (Business)' : 'ტურ-ოპერატორი (Operator)'} | Montera`}
        description="შექმენით Montera-ის ანგარიში კავკასიონის ექსპედიციების დასაჯავშნად ან საკუთარი ტურების სამართავად."
      />

      <div className="text-center max-w-lg mx-auto mb-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-[#E5590C] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Montera Caucasus Registration</span>
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C160F] dark:text-[#EFEAE2]">
          აირჩიეთ ანგარიშის ტიპი
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400">
          გთხოვთ მიუთითოთ, რეგისტრირდებით როგორც მოგზაური, სერტიფიცირებული ტურ-ოპერატორი / გიდი თუ პარტნიორი ბიზნესი.
        </p>
      </div>

      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-6 sm:p-10 shadow-lg space-y-8">
        
        {/* Step 1: Distinct Luxury Role Selection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Role: Hiker (მოგზაური) */}
          <div
            onClick={() => {
              setRole('User');
              setErrorMessage(null);
            }}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left relative ${
              role === 'User'
                ? 'border-[#E5590C] bg-orange-50/50 dark:bg-orange-950/20 shadow-sm'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-900/40'
            }`}
          >
            {role === 'User' && (
              <div className="absolute top-3 right-3 text-[#E5590C]">
                <CheckCircle2 className="w-5 h-5 fill-[#E5590C] text-white" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/80 text-[#E5590C] flex items-center justify-center mb-3">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#E5590C] block">
                მოგზაური · Hiker
              </span>
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                დარეგისტრირდი მოგზაურად
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 leading-relaxed">
                სამთო ტურების დაჯავშნა, გარანტირებული ესქროუ დაცვა, ექსპედიციებში მონაწილეობა და ლიდერბორდის ქულები.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800/80 text-[11px] font-semibold text-stone-600 dark:text-stone-300 flex items-center gap-1">
              <span>გაიხსნება: ტურების კატალოგი და ჯავშნები</span>
            </div>
          </div>

          {/* Role: Tour Operator / Guide (ოპერატორი / გიდი) */}
          <div
            onClick={() => {
              setRole('Operator');
              setErrorMessage(null);
            }}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left relative ${
              role === 'Operator'
                ? 'border-[#E5590C] bg-orange-50/50 dark:bg-orange-950/20 shadow-sm'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-900/40'
            }`}
          >
            {role === 'Operator' && (
              <div className="absolute top-3 right-3 text-[#E5590C]">
                <CheckCircle2 className="w-5 h-5 fill-[#E5590C] text-white" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-stone-900 dark:bg-stone-800 text-stone-100 flex items-center justify-center mb-3">
                <Mountain className="w-5 h-5 text-[#E5590C]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 block">
                ოპერატორი · Guide & DMO
              </span>
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                დარეგისტრირდი ოპერატორად
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 leading-relaxed">
                ტურების გამოქვეყნება, სტუმრების მართვა, ლოკალური პარტნიორების ინტეგრაცია და ესქროუ ანაზღაურება.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800/80 text-[11px] font-semibold text-[#E5590C] flex items-center gap-1">
              <span>გაიხსნება: ოპერატორის სრული დაშბორდი</span>
            </div>
          </div>

          {/* Role: Partner Business (ბიზნესი) */}
          <div
            onClick={() => {
              setRole('Business');
              setErrorMessage(null);
            }}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between text-left relative ${
              role === 'Business'
                ? 'border-[#E5590C] bg-orange-50/50 dark:bg-orange-950/20 shadow-sm'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 bg-stone-50/50 dark:bg-stone-900/40'
            }`}
          >
            {role === 'Business' && (
              <div className="absolute top-3 right-3 text-[#E5590C]">
                <CheckCircle2 className="w-5 h-5 fill-[#E5590C] text-white" />
              </div>
            )}
            <div>
              <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 flex items-center justify-center mb-3">
                <Handshake className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 block">
                ბიზნესი · Business
              </span>
              <h2 className="font-display text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                დარეგისტრირდი ბიზნესად
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 leading-relaxed">
                მარანი, ტრანსპორტი, სასტუმრო — შენი სერვისი გიდების ტურებში და პირდაპირი მოთხოვნები.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200/60 dark:border-stone-800/80 text-[11px] font-semibold text-[#E5590C] flex items-center gap-1">
              <span>გაიხსნება: ბიზნეს დაშბორდი</span>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400 flex items-center gap-2">
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Step 2: Adaptive Form based on role */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name Field */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              {role === 'User'
                ? 'თქვენი სრული სახელი და გვარი (Full Name)'
                : role === 'Business'
                ? 'ობიექტის / კომპანიის დასახელება (Business Name)'
                : 'კომპანიის / სააგენტოს ან გიდის დასახელება (Company/Guide Name)'}
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={role === 'User' ? 'მაგ. გიორგი ბერიძე' : role === 'Business' ? 'მაგ. Château Mukhrani Cellar' : 'მაგ. Caucasus Alpine Adventures'}
                className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              {role === 'User' ? (
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              ) : (
                <Building className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              )}
            </div>
          </div>

          {/* Operator Specific: License or Certification ID */}
          {role === 'Operator' && (
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5 flex items-center justify-between">
                <span>სერტიფიკატის / ლიცენზიის ნომერი (UIAA / GMGA / საიდენტიფიკაციო კოდი)</span>
                <span className="text-[10px] text-stone-400 uppercase">სურვილისამებრ</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={licenseId}
                  onChange={(e) => setLicenseId(e.target.value)}
                  placeholder="მაგ. GMGA-GEO-2024-082 ან შპს 405XXXXXX"
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
                />
                <ShieldCheck className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              ელ-ფოსტის მისამართი (Email)
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
              პაროლი (მინიმუმ 8 სიმბოლო)
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-stone-400 hover:text-stone-600 focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 disabled:opacity-50 cursor-pointer active:scale-98"
            >
              <span>
                {loading
                  ? 'ანგარიში იქმნება...'
                  : role === 'User'
                  ? 'რეგისტრაცია მოგზაურად & კატალოგის გახსნა'
                  : role === 'Business'
                  ? 'რეგისტრაცია ბიზნესად & დაშბორდის გახსნა'
                  : 'რეგისტრაცია ოპერატორად & დაშბორდის გახსნა'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Footer: Sign in link */}
        <div className="text-center text-xs text-stone-500 pt-2 border-t border-stone-100 dark:border-stone-800/80">
          უკვე გაქვთ ანგარიში?{' '}
          <button
            onClick={() => navigate(role === 'Operator' ? '/operator/login' : role === 'Business' ? '/business/login' : '/login')}
            className="text-[#E5590C] font-bold hover:underline cursor-pointer"
          >
            ავტორიზაცია (Sign In)
          </button>
        </div>
      </div>
    </div>
  );
};
