import { useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, Cloud, Eye, EyeOff, KeyRound, Mail, ShieldCheck, Users } from 'lucide-react';
import { accountError, requireAccountClient, supabase } from '../account';

type Mode = 'signup' | 'signin' | 'reset';
const emailFlowsEnabled = import.meta.env.VITE_SUPABASE_EMAIL_ENABLED === 'true';
export function AccountGate({onGuest, onImportGuest}: { onGuest: () => void; onImportGuest: (enabled: boolean) => void }) {
  const [mode, setMode] = useState<Mode>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [importGuest, setImportGuest] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const changeMode = (next: Mode) => {setMode(next); setError(''); setMessage(''); setPassword('');};
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy || !supabase) return;
    setError(''); setMessage(''); setBusy(true);
    try {
      const client = requireAccountClient();
      if (mode === 'reset') {
        if (!emailFlowsEnabled) {setError('Password recovery is not available yet.'); return;}
        const {error} = await client.auth.resetPasswordForEmail(email.trim(), {redirectTo: window.location.origin + '/?account=recovery'});
        if (error) throw error;
        setMessage('If an account exists, a password reset link will arrive in your inbox. Check spam too.');
      } else if (mode === 'signup') {
        if (!name.trim()) {setError('Enter a display name.'); return;}
        onImportGuest(importGuest);
        const {data, error} = await client.auth.signUp({
          email: email.trim(), password, options: {data: {display_name: name.trim().slice(0,80)}, ...(emailFlowsEnabled ? {emailRedirectTo: window.location.origin + '/?account=welcome'} : {})}
        });
        if (error) throw error;
        if (!data.session) {setMessage(emailFlowsEnabled ? 'Check your inbox for a confirmation link, then return here to sign in.' : 'Registration could not finish. Please try again later; you can still study as a guest.'); setPassword('');}
      } else {
        onImportGuest(importGuest);
        const {error} = await client.auth.signInWithPassword({email: email.trim(), password});
        if (error) throw error;
      }
    } catch(e) {onImportGuest(false); setError(accountError(e));}
    finally {setBusy(false);}
  }
  return <section className="account-page">
    <div className="account-story">
      <span className="account-kicker" lang="ar" dir="rtl">حَلَقَاتُ الْعِلْمِ</span>
      <h1>Knowledge grows together.</h1>
      <p>Join a circle of study, keep your notes close and build a steady routine of memorization.</p>
      <ul className="account-benefits">
        <li><Users size={24}/><span><strong>Private study circles</strong><small>Join with an invitation code or organize a circle of your own.</small></span></li>
        <li><Cloud size={24}/><span><strong>Your progress, wherever you study</strong><small>Keep your memorization and notes in your account.</small></span></li>
        <li><BookOpen size={24}/><span><strong>Assigned passages</strong><small>Follow learning assignments from your circle facilitator.</small></span></li>
      </ul>
      <button type="button" className="account-guest" onClick={onGuest}>Explore the library without an account <ArrowRight size={16}/></button>
    </div>
    <div className="account-panel">
      <div className="account-panel-inner">
        <div className="account-brand"><ShieldCheck size={21}/> Rusukh account</div>
        <h2>{mode === 'signup' ? 'Begin your journey' : mode === 'signin' ? 'Welcome back' : 'Reset your password'}</h2>
        <p className="account-subtitle">{mode === 'signup' ? 'Create a student account with your email.' : mode === 'signin' ? 'Sign in with your email and password.' : 'We’ll send a secure reset link if your account exists.'}</p>
        {!supabase && <div role="status" className="account-notice">Account service setup is in progress. Registration will open once it is ready. The entire library remains available without an account.</div>}
        {mode !== 'reset' && <div className="account-tabs" aria-label="Account action"><button type="button" aria-pressed={mode === 'signup'} onClick={()=>changeMode('signup')}>Create account</button><button type="button" aria-pressed={mode === 'signin'} onClick={()=>changeMode('signin')}>Sign in</button></div>}
        <form onSubmit={submit} className="account-form">
          {mode === 'signup' && <label>Display name<input required maxLength={80} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" /></label>}
          <label>Email address<span className="account-input-wrap"><Mail size={17}/><input type="email" required maxLength={160} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></span></label>
          {mode !== 'reset' && <label>Password<span className="account-input-wrap"><KeyRound size={17}/><input type={visible?'text':'password'} required minLength={mode==='signup'?10:undefined} maxLength={128} autoComplete={mode==='signup'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==='signup'?'At least 10 characters':'Your password'}/><button type="button" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(v=>!v)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></span></label>}
          {mode === 'signin' && emailFlowsEnabled && <button className="account-text-button" type="button" onClick={()=>changeMode('reset')}>Forgot password?</button>}
          {mode === 'signin' && <label className="account-checkbox"><input type="checkbox" checked={importGuest} onChange={e=>setImportGuest(e.target.checked)}/> Import guest progress on this device (only if it belongs to you).</label>}
          {error && <p role="alert" className="account-error">{error}</p>}
          {message && <p role="status" className="account-notice">{message}</p>}
          <button type="submit" className="account-submit" disabled={busy||!supabase}>{busy?'Please wait…':mode==='signup'?'Create account':mode==='signin'?'Sign in':'Send reset link'} <ArrowRight size={18}/></button>
          {mode==='reset' && <button type="button" className="account-text-button" onClick={()=>changeMode('signin')}>Back to sign in</button>}
          <p className="account-small">No Google account required. Your email is not displayed to other members of your circle.</p>
          {!emailFlowsEnabled && <p className="account-small">Email verification and password recovery are not yet available. Use your own email address and keep your password safe; you cannot reset it yet.</p>}
        </form>
      </div>
    </div>
  </section>;
}

export function PasswordRecovery({onDone}: {onDone: () => void}) {
  const [password,setPassword]=useState(''), [busy,setBusy]=useState(false), [error,setError]=useState('');
  async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');try{const {error}=await requireAccountClient().auth.updateUser({password});if(error)throw error;onDone();}catch(e){setError(accountError(e));}finally{setBusy(false);}}
  return <section className="workspace-page"><div className="account-panel max-w-xl mx-auto"><div className="account-panel-inner"><h1 className="font-display text-3xl">Choose a new password</h1><form className="account-form" onSubmit={submit}><label>New password<input type="password" autoComplete="new-password" required minLength={10} maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p role="alert" className="account-error">{error}</p>}<button className="account-submit" disabled={busy||!supabase}>{busy?'Saving…':'Update password'}</button></form></div></div></section>;
}
