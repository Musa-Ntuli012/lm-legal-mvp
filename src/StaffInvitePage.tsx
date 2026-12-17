import {FormEvent,useEffect,useMemo,useRef,useState} from 'react';
import {ArrowLeft,Check,CircleAlert,Eye,EyeOff,LoaderCircle,LockKeyhole,Scale,ShieldCheck} from 'lucide-react';
import {apiRequest,ApiRequestError} from './api';

type Invitation={role:'MEMBER'|'MARKER'|'ADMIN';email:string;displayName:string;expiresAt:string;cohortRequired:boolean};

const degrees=['BCom Law','BA Law','LLB','Other'];
const years=['1st year','2nd year','3rd year','4th year','Postgraduate'];

function initialTheme(){
  try{
    const choice=localStorage.getItem('lm-theme-choice');
    if(choice==='dark')return 'dark';
    if(choice==='light')return 'light';
  }catch{}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light';
}

const roleLabel=(role:Invitation['role']|undefined)=>role==='MEMBER'?'student':role==='ADMIN'?'administrator':'marker';

const friendlyExpiry=(value:string|undefined)=>{
  if(!value)return '7 days';
  const end=new Date(value);
  if(Number.isNaN(end.getTime()))return '7 days';
  const days=Math.max(0,Math.ceil((end.getTime()-Date.now())/86400000));
  return days<=1?'less than a day':`${days} days`;
};

export default function StaffInvitePage({onLogin}:{onLogin:()=>void}){
  const [token]=useState(()=>{
    const url=new URL(window.location.href);
    const pathToken=url.pathname.match(/^\/invite\/([^/]+)$/)?.[1];
    const value=pathToken||url.searchParams.get('token')||'';
    if(pathToken)window.history.replaceState({},'','/staff-invite');
    return value;
  });
  const [invite,setInvite]=useState<Invitation|null>(null);
  const [loading,setLoading]=useState(true);
  const [name,setName]=useState('');
  const [lastName,setLastName]=useState('');
  const [degree,setDegree]=useState('');
  const [studyYear,setStudyYear]=useState('');
  const [institution,setInstitution]=useState('');
  const [acceptedTerms,setAcceptedTerms]=useState(false);
  const [acceptedPrivacy,setAcceptedPrivacy]=useState(false);
  const [password,setPassword]=useState('');
  const [confirm,setConfirm]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [reference,setReference]=useState('');
  const [done,setDone]=useState(false);
  const heading=useRef<HTMLHeadingElement|null>(null);
  const [theme]=useState(initialTheme);
  const isStudent=invite?.cohortRequired===true;
  const role=useMemo(()=>roleLabel(invite?.role), [invite?.role]);

  useEffect(()=>{
    let live=true;
    const load=async()=>{
      if(!token){setError('This invitation link is missing its token. Ask the person who invited you to send a new link.');setLoading(false);return}
      try{
        const result=await apiRequest<Invitation>(`/api/invitations/${encodeURIComponent(token)}`);
        if(!live)return;
        setInvite(result);
        setName(result.displayName||'');
      }catch(e){
        if(!live)return;
        setError(inviteErrorCopy(e));
      }finally{
        if(live)setLoading(false);
      }
    };
    void load();
    return()=>{live=false};
  },[token]);

  useEffect(()=>{if(!loading)heading.current?.focus()},[loading]);

  const submit=async(event:FormEvent)=>{
    event.preventDefault();
    setError('');
    setReference('');
    if(password.length<12){setError('Use at least 12 characters for your password.');return}
    if(password!==confirm){setError('The two passwords do not match.');return}
    if(isStudent&&(!degree||!studyYear||institution.trim().length<2||!acceptedTerms||!acceptedPrivacy)){
      setError('Complete your study details and accept the Terms and the Privacy Notice.');
      return;
    }
    setBusy(true);
    try{
      await apiRequest('/api/auth/accept-staff-invite',{method:'POST',body:{
        token,
        password,
        ...(isStudent
          ? {displayName:`${name.trim()} ${lastName.trim()}`.trim(),degree,studyYear,institution:institution.trim(),acceptedTerms:true,acceptedPrivacy:true}
          : (name.trim()?{displayName:name.trim()}:{})),
      }});
      setDone(true);
    }catch(e){
      setError(inviteErrorCopy(e));
      if(e instanceof ApiRequestError&&e.reference)setReference(e.reference);
    }finally{
      setBusy(false);
    }
  };

  const passwordLongEnough=password.length>=12;
  const passwordsMatch=confirm.length>0&&password===confirm;

  if(done)return (
    <main className="invite-page" data-invite-theme={theme}>
      <section className="invite-done" aria-live="polite">
        <span className="invite-done-icon"><Check size={26} strokeWidth={2.4}/></span>
        <div className="eyebrow">INVITATION ACCEPTED</div>
        <h1>Your account is ready</h1>
        <p>{isStudent?'Your student account has been added to the invited cohort. Sign in with your invited email address and the password you just chose.':'Your staff account is active. Sign in with your invited email address and the password you just chose.'}</p>
        <div className="invite-done-meta">
          <span><b>{invite?.email}</b> invited email</span>
          <span><b>{role[0].toUpperCase()+role.slice(1)}</b> account type</span>
        </div>
        <button className="button primary invite-primary" type="button" onClick={onLogin}>Continue to sign in</button>
      </section>
    </main>
  );

  return (
    <main className="invite-page" data-invite-theme={theme}>
      <div className="invite-shell">
        <section className="invite-card">
          <button className="invite-back" type="button" onClick={onLogin}><ArrowLeft size={15}/> Sign in instead</button>
          <div className="invite-brand-row"><span className="invite-mark"><Scale size={18}/></span>LM Legal</div>
          <div className="eyebrow">{isStudent?'STUDENT INVITATION':'STAFF INVITATION'}</div>
          <h1 ref={heading} tabIndex={-1}>{isStudent?'Set up your student account':'Complete your staff account'}</h1>

          {loading&&<p className="invite-loading" role="status"><LoaderCircle className="auth-spinner-icon" size={18}/> Checking your personal invitation</p>}

          {!loading&&!invite&&<div className="invite-alert error" role="alert"><CircleAlert size={18}/><span>{error}</span></div>}

          {!loading&&invite&&<>
            <p className="invite-lede">{invite.email} has been invited as {isStudent?'a student':'an '+role}. This personal link expires in {friendlyExpiry(invite.expiresAt)}.</p>
            {error&&<div className="invite-alert error" role="alert"><CircleAlert size={18}/><span>{error}{reference&&<small>Reference {reference}</small>}</span></div>}
            <form className="invite-form" onSubmit={submit} noValidate>
              {isStudent?<>
                <div className="invite-grid">
                  <label className="form-label">FIRST NAME<input required minLength={1} maxLength={60} autoComplete="given-name" value={name} onChange={e=>setName(e.target.value)}/></label>
                  <label className="form-label">LAST NAME<input required minLength={1} maxLength={60} autoComplete="family-name" value={lastName} onChange={e=>setLastName(e.target.value)}/></label>
                </div>
                <div className="invite-grid">
                  <label className="form-label">DEGREE OR PROGRAMME<select required value={degree} onChange={e=>setDegree(e.target.value)}><option value="">Choose a programme</option>{degrees.map(option=><option key={option} value={option}>{option}</option>)}</select></label>
                  <label className="form-label">YEAR OF STUDY<select required value={studyYear} onChange={e=>setStudyYear(e.target.value)}><option value="">Choose your year</option>{years.map(option=><option key={option} value={option}>{option}</option>)}</select></label>
                </div>
                <label className="form-label">UNIVERSITY OR SCHOOL<input required minLength={2} maxLength={180} autoComplete="organization" value={institution} onChange={e=>setInstitution(e.target.value)}/></label>
              </>:<label className="form-label">DISPLAY NAME<input value={name} onChange={e=>setName(e.target.value)} maxLength={120} autoComplete="name" placeholder="How your name appears to members"/></label>}

              <label className="form-label">PASSWORD
                <div className="invite-password">
                  <LockKeyhole size={16} aria-hidden="true"/>
                  <input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} minLength={12} maxLength={128} autoComplete="new-password" required aria-describedby="invite-password-help"/>
                  <button type="button" className="invite-eye" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(value=>!value)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button>
                </div>
                <small id="invite-password-help">At least 12 characters. A short phrase is easier to remember than a single word.</small>
              </label>
              <label className="form-label">CONFIRM PASSWORD
                <input type={showPassword?'text':'password'} value={confirm} onChange={e=>setConfirm(e.target.value)} maxLength={128} autoComplete="new-password" required/>
                {confirm.length>0&&<small className={passwordsMatch?'invite-check ok':'invite-check'}>{passwordsMatch?'Both passwords match.':'The two passwords do not match yet.'}</small>}
              </label>

              {isStudent&&<div className="auth-consents">
                <label><input type="checkbox" required checked={acceptedTerms} onChange={e=>setAcceptedTerms(e.target.checked)}/> I accept the <a href="/terms" target="_blank" rel="noreferrer">Terms of Use</a>.</label>
                <label><input type="checkbox" required checked={acceptedPrivacy} onChange={e=>setAcceptedPrivacy(e.target.checked)}/> I have read the <a href="/privacy" target="_blank" rel="noreferrer">Privacy Notice</a>.</label>
              </div>}

              <button className="button primary invite-submit" type="submit" disabled={busy||!passwordLongEnough}>
                {busy?<><LoaderCircle className="auth-spinner-icon" size={16}/> Working</>:'Accept invitation'}
              </button>
              <p className="invite-legal">This link works once and only for the invited email address.</p>
            </form>
          </>}
        </section>

        <aside className="invite-brief" aria-label="Invitation summary">
          <div className="eyebrow">YOUR INVITATION</div>
          <h2>{isStudent?'A place in the cohort':'A place on the team'}</h2>
          <dl className="invite-facts">
            <div><dt>Email</dt><dd>{invite?.email||'Waiting for the invitation'}</dd></div>
            <div><dt>Role</dt><dd>{invite?role[0].toUpperCase()+role.slice(1):'Not loaded'}</dd></div>
            <div><dt>Link expires</dt><dd>{friendlyExpiry(invite?.expiresAt)}</dd></div>
          </dl>
          <ul className="invite-steps">
            <li><span>1</span>Choose a password of at least 12 characters.</li>
            <li><span>2</span>{isStudent?'Add your study details so your cohort is correct.':'Confirm the name members and markers will see.'}</li>
            <li><span>3</span>Sign in and start with the current matter.</li>
          </ul>
          <p className="invite-secure"><ShieldCheck size={16}/> Only the invited email address can use this link, and it expires automatically.</p>
        </aside>
      </div>
    </main>
  );
}

function inviteErrorCopy(e:unknown){
  if(e instanceof ApiRequestError){
    if(e.code==='invitation_withdrawn')return 'This invitation was withdrawn. Contact the person who invited you if you still need access.';
    if(e.code==='invitation_expired')return 'This invitation link has expired. Ask the person who invited you to send a new one.';
    if(e.code==='invitation_already_used'||e.status===409)return 'This invitation has already been used. Sign in with your email address instead.';
    if(e.code==='person_already_on_platform')return 'An account already exists for this email address. Sign in instead.';
    if(e.code==='invitation_invalid'||e.code==='invitation_invalid_or_expired'||e.status===400||e.status===404)return 'This invitation link is not valid. Ask the person who invited you to send a new one.';
  }
  if(e instanceof ApiRequestError&&e.status>=500)return 'We could not finish setting up your account just now. Try again in a moment, and quote the reference below if it keeps happening.';
  return e instanceof Error?e.message:'Could not accept this invitation.';
}
