import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { signupUser } from '@/services/api';
import { Button } from '@/components/Button';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', regNo: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 40, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
    );
  }, []);

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError("Passwords don't match"); return; }
    setLoading(true);
    try {
      const res = await signupUser(form.name, form.email, form.password, form.regNo);
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: '#f0f7eb',
    border: '1.5px solid #d0e8c0',
    color: '#1a2e1a',
    fontFamily: 'Inter, sans-serif',
  };

  const fields = [
    { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Doe' },
    { label: 'Email', key: 'email', type: 'email', placeholder: 'john@srm.edu.in' },
    { label: 'Register Number', key: 'regNo', type: 'text', placeholder: 'RA2211003010001' },
    { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' },
    { label: 'Confirm Password', key: 'confirm', type: 'password', placeholder: '••••••••' },
  ];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 py-8"
      style={{ background: 'linear-gradient(135deg, #CFE3C1 0%, #b8d4a8 100%)' }}
    >
      <div ref={cardRef} className="w-full max-w-sm" style={{ opacity: 0 }}>
        <div className="text-center mb-6">
          <div
            className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #4caf50, #2e7d32)' }}
          >
            <GraduationCap size={28} color="white" />
          </div>
          <h1 className="text-2xl font-black" style={{ color: '#1a2e1a' }}>Create Account</h1>
          <p className="text-sm mt-1" style={{ color: '#4a6a4a' }}>Join SRM Pokodi</p>
        </div>

        <div className="card p-6 space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">{error}</div>
          )}

          <form onSubmit={handleSignup} className="space-y-3">
            {fields.map(({ label, key, type, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: '#4a6a4a' }}>{label}</label>
                <div className="relative">
                  <input
                    type={['password', 'confirm'].includes(key) ? (showPwd ? 'text' : 'password') : type}
                    value={form[key]}
                    onChange={handleChange(key)}
                    placeholder={placeholder}
                    required
                    className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = '#4caf50')}
                    onBlur={(e) => (e.target.style.borderColor = '#d0e8c0')}
                  />
                  {key === 'password' && (
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      style={{ color: '#7a9a7a' }}
                    >
                      {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <Button type="submit" fullWidth disabled={loading} size="lg" className="mt-2">
              {loading ? <Loader2 size={18} className="animate-spin" /> : 'Create Account'}
            </Button>
          </form>
        </div>

        <p className="text-center text-sm mt-5" style={{ color: '#4a6a4a' }}>
          Already have an account?{' '}
          <Link to="/login" className="font-bold" style={{ color: '#4caf50' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
