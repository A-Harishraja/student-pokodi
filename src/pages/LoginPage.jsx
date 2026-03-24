import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { loginUser } from '@/services/api';
import { Button } from '@/components/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, loginAsGuest } = useAuthStore();
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 40, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
    );
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await loginUser(email, password);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    loginAsGuest();
    navigate('/dashboard');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #CFE3C1 0%, #b8d4a8 100%)' }}
    >
      <div ref={cardRef} className="w-full max-w-sm" style={{ opacity: 0 }}>
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #4caf50, #2e7d32)' }}
          >
            <GraduationCap size={32} color="white" />
          </div>
          <h1 className="text-2xl font-black" style={{ color: '#1a2e1a' }}>SRM Pokodi</h1>
          <p className="text-sm mt-1" style={{ color: '#4a6a4a' }}>Student Dashboard</p>
        </div>

        {/* Card */}
        <div className="card p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold" style={{ color: '#1a2e1a' }}>Welcome back 👋</h2>
            <p className="text-sm" style={{ color: '#7a9a7a' }}>Sign in to your account</p>
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: '#4a6a4a' }}>
                Email / Register No
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="RA2211003010001"
                required
                className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: '#f0f7eb',
                  border: '1.5px solid #d0e8c0',
                  color: '#1a2e1a',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#4caf50')}
                onBlur={(e) => (e.target.style.borderColor = '#d0e8c0')}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: '#4a6a4a' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-2.5 pr-10 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: '#f0f7eb',
                    border: '1.5px solid #d0e8c0',
                    color: '#1a2e1a',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#4caf50')}
                  onBlur={(e) => (e.target.style.borderColor = '#d0e8c0')}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: '#7a9a7a' }}
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <Button type="submit" fullWidth disabled={loading} size="lg">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Sign In'}
            </Button>
          </form>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: '#d0e8c0' }} />
            <span className="text-xs" style={{ color: '#7a9a7a' }}>or</span>
            <div className="flex-1 h-px" style={{ background: '#d0e8c0' }} />
          </div>

          <Button variant="outline" fullWidth onClick={handleGuest} size="lg">
            Continue as Guest 🙈
          </Button>
        </div>

        <p className="text-center text-sm mt-5" style={{ color: '#4a6a4a' }}>
          Don't have an account?{' '}
          <Link to="/signup" className="font-bold" style={{ color: '#4caf50' }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
