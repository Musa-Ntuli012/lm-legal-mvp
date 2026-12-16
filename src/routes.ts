export const routePaths:Record<string,string>={
  Landing:'/',Pricing:'/pricing',Checkout:'/checkout',Cookies:'/cookies',Contact:'/contact','Staff invite':'/staff-invite',
  'MFA setup':'/mfa/setup','Security':'/admin/security','MFA verification':'/signin/code',Privacy:'/privacy',Terms:'/terms',
  Login:'/login','Session expired':'/login?expired','Sign in paused':'/login?locked',Register:'/register','Check email':'/register/sent','Forgot password':'/forgot','Verify email':'/verify','Reset password':'/reset',
  Overview:'/app','My matters':'/app/matters',Submissions:'/app/submissions',Feedback:'/app/feedback',Progress:'/app/progress',Notifications:'/app/notifications',Membership:'/app/membership',
  Account:'/app/account','Account password':'/app/account/password','Account export':'/app/account/export','Account delete':'/app/account/delete',
  'Admin overview':'/admin',Tasks:'/admin/tasks',Payments:'/admin/payments',Members:'/admin/members',Cohorts:'/admin/cohorts',Marking:'/admin/marking',Settings:'/admin/settings','Privacy requests':'/admin/privacy','Audit log':'/admin/audit',
  'Marking queue':'/marker',Calibration:'/marker/calibration',
};

const pathPages=Object.fromEntries(Object.entries(routePaths).map(([page,path])=>[path,page])) as Record<string,string>;

export function pageFromPath(path:string):string{
  const url=new URL(path,'https://lm-legal.invalid');
  const normalized=url.pathname.length>1?url.pathname.replace(/\/+$/,''):url.pathname;
  if(normalized==='/index.html')return 'Landing';
  if(/^\/invite\/[^/]+$/.test(normalized))return 'Staff invite';
  
  if(/^\/admin\/tasks\/[0-9a-f-]+\/rubric$/i.test(normalized))return 'Task rubric';
  if(/^\/admin\/tasks\/[0-9a-f-]+\/model$/i.test(normalized))return 'Task model answer';
  if(/^\/admin\/tasks\/[0-9a-f-]+\/schedule$/i.test(normalized))return 'Task schedule';
  if(/^\/admin\/tasks\/[0-9a-f-]+\/preview$/i.test(normalized))return 'Task preview';
  if(/^\/admin\/payments\/[0-9a-f-]+$/i.test(normalized))return 'Payment detail';
  if(/^\/app\/payment\/[0-9a-f-]+(?:\/(?:pending|issue))?$/i.test(normalized))return 'Membership';
  if(/^\/app\/matters\/[0-9a-f-]+\/feedback$/i.test(normalized))return 'Feedback';
  if(/^\/app\/matters\/[0-9a-f-]+\/done$/i.test(normalized))return 'My matters';
  if(/^\/app\/matters\/[0-9a-f-]+$/i.test(normalized))return 'My matters';
  if(/^\/verify\/[^/]+$/.test(normalized))return 'Verify email';
  if(/^\/reset\/[^/]+$/.test(normalized))return 'Reset password';
  if(normalized==='/mfa/verify')return 'MFA verification';
  if((normalized==='/login'||normalized==='/signin')&&url.searchParams.has('locked'))return 'Sign in paused';
  if((normalized==='/login'||normalized==='/signin')&&url.searchParams.has('expired'))return 'Session expired';
  if(normalized==='/signin')return 'Login';
  return pathPages[normalized]||'Not found';
}
