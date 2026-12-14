export const routePaths:Record<string,string>={
  Landing:'/',Pricing:'/pricing',Cookies:'/cookies',Contact:'/contact',
  'MFA setup':'/mfa/setup','MFA verification':'/signin/code',Privacy:'/privacy',Terms:'/terms',
  Login:'/login','Session expired':'/login?expired','Sign in paused':'/login?locked',Register:'/register','Check email':'/register/sent','Forgot password':'/forgot','Verify email':'/verify','Reset password':'/reset',
  Overview:'/app','My matters':'/app/matters',Submissions:'/app/submissions',Feedback:'/app/feedback',Progress:'/app/progress',Notifications:'/app/notifications',Membership:'/app/membership',
  Account:'/app/account','Account password':'/app/account/password','Account export':'/app/account/export','Account delete':'/app/account/delete',
  'Admin overview':'/admin',Tasks:'/admin/tasks',Payments:'/admin/payments',Members:'/admin/members',Marking:'/admin/marking',Settings:'/admin/settings','Privacy requests':'/admin/privacy','Audit log':'/admin/audit',
  'Marking queue':'/marker',Calibration:'/marker/calibration',
};

const pathPages=Object.fromEntries(Object.entries(routePaths).map(([page,path])=>[path,page])) as Record<string,string>;

export function pageFromPath(path:string):string{
  const url=new URL(path,'https://lm-legal.invalid');
  const normalized=url.pathname.length>1?url.pathname.replace(/\/+$/,''):url.pathname;
  if(normalized==='/index.html')return 'Landing';
  if(/^\/verify\/[^/]+$/.test(normalized))return 'Verify email';
  if(/^\/reset\/[^/]+$/.test(normalized))return 'Reset password';
  if(normalized==='/mfa/verify')return 'MFA verification';
  if((normalized==='/login'||normalized==='/signin')&&url.searchParams.has('locked'))return 'Sign in paused';
  if((normalized==='/login'||normalized==='/signin')&&url.searchParams.has('expired'))return 'Session expired';
  if(normalized==='/signin')return 'Login';
  return pathPages[normalized]||'Not found';
}
