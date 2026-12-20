(function(){
  const $=id=>document.getElementById(id);
  const status=$('authStatus'), email=$('authEmail'), password=$('authPassword');
  const login=$('authLogin'), signup=$('authSignup'), logout=$('authLogout'), logoutTop=$('accountLogoutTop');
  const account=$('accountEmail'), premiumStatus=$('premiumStatus'), requestBtn=$('premiumRequest');
  const adminPanel=$('adminPanel'), adminRequests=$('adminRequests');
  const forgot=$('forgotPassword'), resetPanel=$('passwordResetPanel'), newPassword=$('newAuthPassword'), savePassword=$('saveNewPassword');
  if(!status)return;
  const url=window.MUSIK_SUPABASE_URL, key=window.MUSIK_SUPABASE_ANON_KEY;
  const configured=typeof url==='string'&&typeof key==='string'&&url.startsWith('https://')&&key.startsWith('sb_publishable_');
  const buttons=[login,signup,logout,logoutTop,requestBtn,forgot,savePassword].filter(Boolean);
  function msg(el,value){if(el)el.textContent=value;}
  function busy(button,value){if(button)button.disabled=value;}
  if(!configured){msg(status,'La conexión de MUSI K está incompleta. Revisa supabase-config.js.');buttons.forEach(b=>busy(b,true));return;}
  if(!window.supabase||typeof window.supabase.createClient!=='function'){
    msg(status,'No cargó el servicio de acceso. Comprueba tu conexión e intenta actualizar la página.');
    buttons.forEach(b=>busy(b,true));return;
  }
  let client;
  try{client=window.supabase.createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});}
  catch(error){msg(status,'No se pudo iniciar el acceso: '+error.message);buttons.forEach(b=>busy(b,true));return;}
  window.musikSupabase=client;
  let currentUser=null,isAdmin=false;
  async function refreshPremium(){
    if(!currentUser)return;
    const admin=await client.rpc('musik_is_admin');
    isAdmin=!admin.error&&admin.data===true;
    if(adminPanel)adminPanel.hidden=!isAdmin;
    if(isAdmin)await loadAdminRequests();
    msg(premiumStatus,'Consultando tu estado Premium…');
    const {data,error}=await client.rpc('musik_has_premium');
    if(error){msg(premiumStatus,'Sesión iniciada. El estado Premium aún no está disponible; revisa la configuración Premium.');return;}
    msg(premiumStatus,data?'Premium activo.':'Cuenta gratuita. Después de verificar el pago puedes solicitar Premium.');
  }
  async function loadAdminRequests(){
    if(!isAdmin||!adminRequests)return;
    adminRequests.replaceChildren();
    const {data,error}=await client.rpc('musik_admin_list_requests');
    if(error){msg(adminRequests,'No se pudieron cargar las solicitudes: '+error.message);return;}
    if(!data?.length){msg(adminRequests,'No hay solicitudes registradas.');return;}
    data.forEach(row=>{
      const card=document.createElement('div');card.className='tile';card.style.display='block';
      const title=document.createElement('strong');title.textContent=row.email||row.user_id;
      const detail=document.createElement('p');detail.className='sub';detail.textContent='Estado: '+row.status+' · Solicitud: '+new Date(row.created_at).toLocaleString()+' · Premium: '+(row.subscription_status||'inactivo');
      card.append(title,detail);
      if(row.status==='pending'){
        const approve=document.createElement('button');approve.className='action';approve.textContent='Activar 30 días';
        approve.onclick=async()=>{busy(approve,true);const result=await client.rpc('musik_admin_activate_premium',{p_user_id:row.user_id,p_days:30,p_request_id:row.request_id});if(result.error){msg(detail,'Error: '+result.error.message);busy(approve,false);}else{msg(detail,'Premium activado por 30 días.');await loadAdminRequests();}};
        const reject=document.createElement('button');reject.className='action secondary';reject.textContent='Rechazar';
        reject.onclick=async()=>{busy(reject,true);const result=await client.rpc('musik_admin_reject_request',{p_request_id:row.request_id});if(result.error){msg(detail,'Error: '+result.error.message);busy(reject,false);}else await loadAdminRequests();};
        card.append(approve,reject);
      }
      adminRequests.append(card);
    });
  }
  function showSession(session){
    currentUser=session?.user||null;
    msg(account,currentUser?currentUser.email:'No has iniciado sesión');
    const role=$('accountRole');
    if(role)msg(role,currentUser?'Sesión iniciada · Verificando tipo de cuenta…':'No has iniciado sesión');
    if(login)login.hidden=!!currentUser;
    if(signup)signup.hidden=!!currentUser;
    if(logout)logout.hidden=!currentUser;
    if(logoutTop)logoutTop.hidden=!currentUser;
    if(requestBtn)requestBtn.disabled=!currentUser;
    if(!currentUser){msg(status,'Ingresa con tu correo o crea una cuenta.');msg(premiumStatus,'Inicia sesión para consultar tu estado.');if(adminPanel)adminPanel.hidden=true;isAdmin=false;}
    else{
      msg(status,'Sesión iniciada correctamente.');
      refreshPremium().then(()=>{
        const role=$('accountRole');
        if(role)msg(role,isAdmin?'Administrador conectado · Acceso de administración habilitado':'Cliente conectado · Tu cuenta está activa');
      }).catch(error=>{const role=$('accountRole');if(role)msg(role,'Sesión iniciada · No se pudo verificar el tipo de cuenta.');msg(premiumStatus,'Error al consultar Premium: '+error.message);});
    }
  }
  if(forgot)forgot.addEventListener('click',async(event)=>{
    event.preventDefault();
    const address=email?.value.trim();
    if(!address){msg(status,'Escribe primero gabrielrozotorrijos@gmail.com en el campo de correo.');email?.focus();return;}
    if(!email.checkValidity()){msg(status,'El correo no tiene un formato válido. Revísalo e intenta otra vez.');email?.focus();return;}
    busy(forgot,true);
    msg(status,'Enviando solicitud de recuperación a Supabase…');
    try{
      const result=await client.auth.resetPasswordForEmail(address,{redirectTo:location.origin+location.pathname});
      if(result.error)msg(status,'No se pudo enviar el enlace: '+result.error.message);
      else msg(status,'Solicitud aceptada. Revisa Recibidos y Spam. Si no llega, debemos revisar el SMTP de este proyecto MUSI K.');
    }catch(error){msg(status,'No se pudo completar la solicitud: '+(error?.message||String(error)));}
    finally{busy(forgot,false);}
  });
  if(savePassword)savePassword.onclick=async()=>{
    const value=newPassword?.value||'';
    if(value.length<8){msg(status,'La nueva contraseña debe tener al menos 8 caracteres.');return;}
    busy(savePassword,true);
    try{const {error}=await client.auth.updateUser({password:value});msg(status,error?'No se pudo actualizar la contraseña: '+error.message:'Contraseña actualizada correctamente.');if(!error){newPassword.value='';if(resetPanel)resetPanel.hidden=true;}}
    catch(error){msg(status,'Error de conexión: '+error.message);}
    finally{busy(savePassword,false);}
  };
  if(login)login.onclick=async()=>{
    if(!email?.value.trim()||!password?.value){msg(status,'Escribe tu correo y contraseña.');return;}
    busy(login,true);
    try{const {error}=await client.auth.signInWithPassword({email:email.value.trim(),password:password.value});msg(status,error?'No se pudo iniciar sesión: '+error.message:'Inicio de sesión correcto.');}
    catch(error){msg(status,'Error de conexión al iniciar sesión: '+error.message);}
    finally{busy(login,false);}
  };
  if(signup)signup.onclick=async()=>{
    const address=email?.value.trim(),pass=password?.value||'';
    if(!address||!email.checkValidity()){msg(status,'Escribe un correo electrónico válido.');return;}
    if(pass.length<8){msg(status,'La contraseña debe tener al menos 8 caracteres.');return;}
    busy(signup,true);
    try{
      const {data,error}=await client.auth.signUp({email:address,password:pass,options:{emailRedirectTo:location.origin+location.pathname}});
      msg(status,error?'No se pudo crear la cuenta: '+error.message:(data.session?'Cuenta creada correctamente.':'Cuenta creada. Revisa tu correo para confirmar la dirección antes de iniciar sesión.'));
    }catch(error){msg(status,'Error de conexión al crear la cuenta: '+error.message);}
    finally{busy(signup,false);}
  };
  async function signOutAccount(button){busy(button,true);try{const {error}=await client.auth.signOut();msg(status,error?'No se pudo cerrar sesión: '+error.message:'Sesión cerrada correctamente.');}catch(error){msg(status,'Error al cerrar sesión: '+error.message);}finally{busy(button,false);}}
  if(logout)logout.onclick=()=>signOutAccount(logout);
  if(logoutTop)logoutTop.onclick=()=>signOutAccount(logoutTop);
  if(requestBtn)requestBtn.onclick=async()=>{
    if(!currentUser){msg(premiumStatus,'Primero debes iniciar sesión.');return;}
    busy(requestBtn,true);
    try{const {error}=await client.rpc('musik_request_premium');msg(premiumStatus,error?'No se pudo enviar la solicitud: '+error.message:'Solicitud enviada. El administrador revisará el pago de $10.000 COP.');}
    catch(error){msg(premiumStatus,'Error al enviar la solicitud: '+error.message);}
    finally{busy(requestBtn,false);}
  };
  const refreshAdmin=$('refreshAdmin');if(refreshAdmin)refreshAdmin.onclick=()=>loadAdminRequests();
  client.auth.onAuthStateChange((event,session)=>{
    Promise.resolve().then(()=>{showSession(session);if(event==='PASSWORD_RECOVERY'&&resetPanel){resetPanel.hidden=false;msg(status,'Escribe tu nueva contraseña para terminar la recuperación.');openAccountView();}});
  });
  function openAccountView(){const view=$('account');if(view){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x===view));document.querySelectorAll('nav button').forEach(x=>x.classList.remove('active'));}}
  client.auth.getSession().then(({data,error})=>{if(error)msg(status,'No se pudo consultar la sesión: '+error.message);else showSession(data.session);}).catch(error=>msg(status,'Error de conexión: '+error.message));
})();