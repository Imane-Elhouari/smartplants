import { Head, useForm } from '@inertiajs/react';
import { Leaf, Droplets, Thermometer, Wind, LoaderCircle, Lock, Mail } from 'lucide-react';
import { FormEventHandler } from 'react';
import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';

interface LoginForm {
    [key: string]: any;
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Connexion — Smart Plant Health Guardian" />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                .login-page * { font-family: 'Inter', sans-serif; box-sizing: border-box; }
                @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.7} 50%{transform:translateY(-20px) rotate(10deg);opacity:1} }
                @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg);opacity:.5} 50%{transform:translateY(-15px) rotate(-8deg);opacity:.9} }
                @keyframes pulse-slow { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:0.7;transform:scale(1.05)} }
                @keyframes slide-up { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
                @keyframes shine { from{left:-100%} to{left:200%} }
                .float-1 { animation: float 6s ease-in-out infinite; }
                .float-2 { animation: float2 8s ease-in-out infinite 1s; }
                .float-3 { animation: float 7s ease-in-out infinite 2s; }
                .float-4 { animation: float2 9s ease-in-out infinite 0.5s; }
                .pulse-bg { animation: pulse-slow 4s ease-in-out infinite; }
                .slide-up { animation: slide-up 0.6s ease-out forwards; }
                .slide-up-delay { animation: slide-up 0.6s ease-out 0.15s forwards; opacity: 0; }
                .slide-up-delay2 { animation: slide-up 0.6s ease-out 0.3s forwards; opacity: 0; }
                .login-input {
                    width:100%; padding:12px 16px 12px 44px;
                    background:rgba(255,255,255,0.08); border:1.5px solid rgba(255,255,255,0.15);
                    border-radius:12px; color:#fff; font-size:15px; outline:none;
                    transition:all 0.25s ease; backdrop-filter:blur(8px);
                }
                .login-input::placeholder { color:rgba(255,255,255,0.45); }
                .login-input:focus { border-color:rgba(110,231,183,0.7); background:rgba(255,255,255,0.12); box-shadow:0 0 0 3px rgba(110,231,183,0.15); }
                .login-input.error { border-color:rgba(252,165,165,0.7); }
                .login-btn {
                    width:100%; padding:14px; border:none; border-radius:12px;
                    background:linear-gradient(135deg,#10b981,#059669);
                    color:#fff; font-size:16px; font-weight:600; cursor:pointer;
                    transition:all 0.25s ease; position:relative; overflow:hidden;
                }
                .login-btn:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 25px rgba(16,185,129,0.45); }
                .login-btn:active:not(:disabled) { transform:translateY(0); }
                .login-btn:disabled { opacity:0.7; cursor:not-allowed; }
                .login-btn::after { content:''; position:absolute; top:0; left:-100%; width:60%; height:100%; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent); transition:left 0.5s; }
                .login-btn:hover:not(:disabled)::after { left:200%; }
                .stat-chip {
                    display:flex; align-items:center; gap:8px; padding:10px 16px;
                    background:rgba(255,255,255,0.1); border-radius:50px;
                    border:1px solid rgba(255,255,255,0.2); backdrop-filter:blur(10px);
                    color:rgba(255,255,255,0.9); font-size:13px; font-weight:500;
                }
                .forgot-link { color:rgba(110,231,183,0.9); text-decoration:none; font-size:13px; transition:color 0.2s; }
                .forgot-link:hover { color:#6ee7b7; }
            `}</style>

            <div className="login-page" style={{
                minHeight:'100vh', display:'flex',
                background:'linear-gradient(135deg, #0f2419 0%, #0d3025 30%, #064e3b 60%, #065f46 100%)',
            }}>
                {/* LEFT PANEL — Branding */}
                <div style={{
                    flex:'0 0 50%', position:'relative', overflow:'hidden', padding:'48px',
                    display:'flex', flexDirection:'column', justifyContent:'space-between',
                    background:'linear-gradient(160deg, rgba(6,78,59,0.6) 0%, rgba(4,120,87,0.3) 100%)',
                }} className="hidden lg:flex">
                    {/* Animated blobs */}
                    <div className="pulse-bg" style={{
                        position:'absolute', top:'10%', left:'10%', width:'350px', height:'350px',
                        borderRadius:'50%', background:'radial-gradient(circle, rgba(16,185,129,0.25) 0%, transparent 70%)',
                        filter:'blur(40px)',
                    }} />
                    <div className="pulse-bg" style={{
                        position:'absolute', bottom:'15%', right:'5%', width:'280px', height:'280px',
                        borderRadius:'50%', background:'radial-gradient(circle, rgba(52,211,153,0.2) 0%, transparent 70%)',
                        filter:'blur(50px)', animationDelay:'2s',
                    }} />

                    {/* Floating icons */}
                    <div className="float-1" style={{ position:'absolute', top:'18%', right:'22%', fontSize:'40px', filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>🌿</div>
                    <div className="float-2" style={{ position:'absolute', top:'35%', left:'15%', fontSize:'32px', filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>💧</div>
                    <div className="float-3" style={{ position:'absolute', bottom:'30%', right:'15%', fontSize:'36px', filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>🌱</div>
                    <div className="float-4" style={{ position:'absolute', bottom:'20%', left:'25%', fontSize:'28px', filter:'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>🌡️</div>

                    {/* Logo */}
                    <div style={{ position:'relative', zIndex:1 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'8px' }}>
                            <div style={{
                                width:'48px', height:'48px', borderRadius:'14px',
                                background:'linear-gradient(135deg,#10b981,#059669)',
                                display:'flex', alignItems:'center', justifyContent:'center',
                                boxShadow:'0 8px 24px rgba(16,185,129,0.4)',
                            }}>
                                <Leaf style={{ width:'26px', height:'26px', color:'#fff' }} />
                            </div>
                            <div>
                                <p style={{ color:'rgba(255,255,255,0.6)', fontSize:'11px', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', margin:0 }}>Smart Plant</p>
                                <p style={{ color:'#fff', fontSize:'18px', fontWeight:700, margin:0, lineHeight:1.2 }}>Health Guardian</p>
                            </div>
                        </div>
                    </div>

                    {/* Central hero text */}
                    <div style={{ position:'relative', zIndex:1 }}>
                        <h1 style={{
                            fontSize:'44px', fontWeight:800, color:'#fff', lineHeight:1.15, margin:0,
                            textShadow:'0 2px 20px rgba(0,0,0,0.4)',
                        }}>
                            Gardez vos<br />
                            <span style={{ background:'linear-gradient(90deg,#6ee7b7,#34d399)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                                plantes en bonne
                            </span><br />
                            santé
                        </h1>
                        <p style={{ color:'rgba(255,255,255,0.65)', fontSize:'16px', marginTop:'16px', maxWidth:'360px', lineHeight:1.6 }}>
                            Surveillez, analysez et agissez en temps réel grâce à des capteurs intelligents et des actionneurs automatisés.
                        </p>
                        <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginTop:'32px' }}>
                            <div className="stat-chip"><Thermometer style={{width:'16px',height:'16px',color:'#34d399'}} /> Température</div>
                            <div className="stat-chip"><Droplets style={{width:'16px',height:'16px',color:'#60a5fa'}} /> Humidité</div>
                            <div className="stat-chip"><Wind style={{width:'16px',height:'16px',color:'#a78bfa'}} /> CO₂</div>
                        </div>
                    </div>

                    {/* Bottom decoration */}
                    <div style={{ position:'relative', zIndex:1 }}>
                        <p style={{ color:'rgba(255,255,255,0.35)', fontSize:'12px', margin:0 }}>
                            © {new Date().getFullYear()} Smart Plant Health Guardian
                        </p>
                    </div>
                </div>

                {/* RIGHT PANEL — Login Form */}
                <div style={{
                    flex:1, display:'flex', alignItems:'center', justifyContent:'center',
                    padding:'24px', position:'relative',
                }}>
                    {/* Subtle background pattern */}
                    <div style={{
                        position:'absolute', inset:0,
                        backgroundImage:'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.04) 1px, transparent 0)',
                        backgroundSize:'32px 32px',
                    }} />

                    <div className="slide-up" style={{
                        width:'100%', maxWidth:'420px', position:'relative', zIndex:1,
                    }}>
                        {/* Mobile logo */}
                        <div className="lg:hidden" style={{ textAlign:'center', marginBottom:'32px' }}>
                            <div style={{
                                width:'56px', height:'56px', borderRadius:'16px',
                                background:'linear-gradient(135deg,#10b981,#059669)',
                                display:'inline-flex', alignItems:'center', justifyContent:'center',
                                boxShadow:'0 8px 24px rgba(16,185,129,0.4)',
                                marginBottom:'12px',
                            }}>
                                <Leaf style={{ width:'30px', height:'30px', color:'#fff' }} />
                            </div>
                            <p style={{ color:'#fff', fontSize:'20px', fontWeight:700, margin:0 }}>Smart Plant Health Guardian</p>
                        </div>

                        {/* Card */}
                        <div style={{
                            background:'rgba(255,255,255,0.07)', backdropFilter:'blur(20px)',
                            border:'1.5px solid rgba(255,255,255,0.12)', borderRadius:'24px',
                            padding:'40px',
                            boxShadow:'0 25px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
                        }}>
                            <div className="slide-up-delay" style={{ marginBottom:'32px' }}>
                                <h2 style={{ color:'#fff', fontSize:'26px', fontWeight:700, margin:'0 0 6px' }}>Connexion</h2>
                                <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'14px', margin:0 }}>
                                    Accédez à votre tableau de bord
                                </p>
                            </div>

                            {status && (
                                <div style={{
                                    background:'rgba(16,185,129,0.15)', border:'1px solid rgba(16,185,129,0.3)',
                                    borderRadius:'10px', padding:'12px 16px', marginBottom:'20px',
                                    color:'#6ee7b7', fontSize:'14px',
                                }}>
                                    {status}
                                </div>
                            )}

                            <form onSubmit={submit} className="slide-up-delay2" style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
                                {/* Email */}
                                <div>
                                    <label style={{ color:'rgba(255,255,255,0.75)', fontSize:'13px', fontWeight:500, display:'block', marginBottom:'8px' }}>
                                        Adresse e-mail
                                    </label>
                                    <div style={{ position:'relative' }}>
                                        <Mail style={{
                                            position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)',
                                            width:'18px', height:'18px', color:'rgba(255,255,255,0.35)',
                                        }} />
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="vous@exemple.com"
                                            className={`login-input ${errors.email ? 'error' : ''}`}
                                        />
                                    </div>
                                    <InputError message={errors.email} />
                                </div>

                                {/* Password */}
                                <div>
                                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'8px' }}>
                                        <label style={{ color:'rgba(255,255,255,0.75)', fontSize:'13px', fontWeight:500 }}>
                                            Mot de passe
                                        </label>
                                        {canResetPassword && (
                                            <a href={route('password.request')} className="forgot-link" tabIndex={5}>
                                                Mot de passe oublié ?
                                            </a>
                                        )}
                                    </div>
                                    <div style={{ position:'relative' }}>
                                        <Lock style={{
                                            position:'absolute', left:'14px', top:'50%', transform:'translateY(-50%)',
                                            width:'18px', height:'18px', color:'rgba(255,255,255,0.35)',
                                        }} />
                                        <input
                                            id="password"
                                            type="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            placeholder="••••••••"
                                            className={`login-input ${errors.password ? 'error' : ''}`}
                                        />
                                    </div>
                                    <InputError message={errors.password} />
                                </div>

                                {/* Remember me */}
                                <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                                    <Checkbox
                                        id="remember"
                                        name="remember"
                                        tabIndex={3}
                                        checked={data.remember}
                                        onCheckedChange={(checked) => setData('remember', !!checked)}
                                        style={{ borderColor:'rgba(255,255,255,0.3)' }}
                                    />
                                    <label htmlFor="remember" style={{ color:'rgba(255,255,255,0.6)', fontSize:'14px', cursor:'pointer' }}>
                                        Se souvenir de moi
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    tabIndex={4}
                                    disabled={processing}
                                    className="login-btn"
                                    style={{ marginTop:'4px' }}
                                >
                                    {processing ? (
                                        <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}>
                                            <LoaderCircle style={{ width:'18px', height:'18px', animation:'spin 1s linear infinite' }} />
                                            Connexion...
                                        </span>
                                    ) : (
                                        <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}>
                                            <Leaf style={{ width:'18px', height:'18px' }} />
                                            Se connecter
                                        </span>
                                    )}
                                </button>
                            </form>
                        </div>

                        <p style={{ textAlign:'center', color:'rgba(255,255,255,0.4)', fontSize:'12px', marginTop:'24px' }}>
                            Système de surveillance intelligent pour vos plantes 🌿
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
