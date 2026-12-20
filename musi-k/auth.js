(function(){
  const url=window.MUSIK_SUPABASE_URL, key=window.MUSIK_SUPABASE_ANON_KEY;
  const $=id=>document.getElementById(id);
  const status=$('authStatus'), email=$('authEmail'), password=$('authPassword');
  const login=$('authLogin'), signup=$('authSignup'), logout=$('authLogout');
  const account=$('accountEmail'), premiumStatus=$('premiumStatus'), requestBtn=$('premiumRequest');
  const adminPanel=$('adminPanel'), adminRequests=$('adminRequests');
  const forgot=$('forgotPassword'), resetPanel=$('passwordResetPanel'), newPassword=$('newAuthPassword'), savePassword=$('saveNewPassword');
  if(!status)return;
  const configured=url && key && !url.includes('PEGA_AQUI') && !key.includes('PEGA_AQUI');
  if(!configured || !window.supabase){status.textContent='Falta conectar el proyecto Supabase de MUSI K.';[login,signup,logout,requestBtn,forgot,savePassword].filter(Boolean).forEach(b=>b.disabled=true);return;}
  const client=window.supabase.createClient(url,key);
  window.musikSupabase=client;
  let currentUser=null, isAdmin=false;
  function msg(el,text){if(el)el.textContent=text;}
  function showSession(session){
    currentUser=session?.user||null;
    msg(account,currentUser?currentUser.email:'No has iniciado sesión');
    msg(status,currentUser?'Sesión iniciada correctamente.':'Ingresa con tu correo o crea una cuenta.');
    if(login)login.hidden=!!currentUser;if(signup)signup.hidden=!!currentUser;if(logout)logout.hidden=!currentUser;
    if(requestBtn)requestBtn.disabled=!currentUser;
    if(!currentUser){msg(premiumStatus,'Inicia sesión para consultar tu estado.');if(adminPanel)adminPanel.hidden=true;isAdmin=false;}
    else refreshPremium();
  }
  async function refreshPremium(){
    if(!currentUser)return;
    const {data,error}=await client.rpc('musik_has_premium');
    if(error){msg(premiumStatus,'No se pudo consultar Premium. Ejecuta primero el SQL de MUSI K en Supabase.');return;}
    msg(premiumStatus,data?'Premium activo.':'Cuenta gratuita. Puedes solicitar activación después de realizar el pago.');
    const a=await client.rpc('musik_is_admin');isAdmin=!a.error&&a.data===true;
    if(adminPanel)adminPanel.hidden=!isAdmin;
    if(isAdmin)loadAdminRequests();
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
        approve.onclick=async()=>{approve.disabled=true;const {error}=await client.rpc('musik_admin_activate_premium',{p_user_id:row.user_id,p_days:30,p_request_id:row.request_id});if(error){msg(detail,'Error: '+error.message);approve.disabled=false;}else{msg(detail,'Premium activado por 30 días.');loadAdminRequests();}};
        const reject=document.createElement('button');reject.className='action secondary';reject.textContent='Rechazar';
        reject.onclick=async()=>{reject.disabled=true;const {error}=await client.rpc('musik_admin_reject_request',{p_request_id:row.request_id});if(error){msg(detail,'Error: '+error.message);reject.disabled=false;}else loadAdminRequests();};
        card.append(approve,reject);
      }
      adminRequests.append(card);
    });
  }
  if(forgot)forgot.onclick=async()=>{const address=email.value.trim();if(!address){msg(status,'Escribe tu correo para enviarte el enlace de recuperación.');email.focus();return;}forgot.disabled=true;const {error}=await client.auth.resetPasswordForEmail(address,{redirectTo:location.origin+location.pathname});msg(status,error?'No se pudo enviar el enlace: '+error.message:'Te enviamos un enlace para restablecer tu contraseña. Revisa tu correo y la carpeta de spam.');forgot.disabled=false;};
  if(savePassword)savePassword.onclick=async()=>{const value=newPassword?.value||'';if(value.length<8){msg(status,'La nueva contraseña debe tener al menos 8 caracteres.');return;}savePassword.disabled=true;const {error}=await client.auth.updateUser({password:value});msg(status,error?'No se pudo actualizar la contraseña: '+error.message:'Contraseña actualizada correctamente. Ya puedes iniciar sesión.');if(!error){if(newPassword)newPassword.value='';if(resetPanel)resetPanel.hidden=true;}savePassword.disabled=false;};
  if(login)login.onclick=async()=>{if(!email.value.trim()||!password.value){msg(status,'Escribe tu correo y contraseña.');return;}login.disabled=true;const {error}=await client.auth.signInWithPassword({email:email.value.trim(),password:password.value});msg(status,error?'No se pudo iniciar sesión: '+error.message:'Inicio de sesión correcto.');login.disabled=false;};
  if(signup)signup.onclick=async()=>{if(!email.value.trim()||password.value.length<8){msg(status,'Escribe un correo válido y una contraseña de al menos 8 caracteres.');return;}signup.disabled=true;const {data,error}=await client.auth.signUp({email:email.value.trim(),password:password.value,options:{emailRedirectTo:location.origin+location.pathname}});msg(status,error?'No se pudo crear la cuenta: '+error.message:(data.session?'Cuenta creada correctamente.':'Cuenta creada. Revisa tu correo para confirmar la dirección.'));signup.disabled=false;};
  if(logout)logout.onclick=async()=>{const {error}=await client.auth.signOut();msg(status,error?'No se pudo cerrar sesión: '+error.message:'Sesión cerrada.');};
  if(requestBtn)requestBtn.onclick=async()=>{requestBtn.disabled=true;const {error}=await client.rpc('musik_request_premium');msg(premiumStatus,error?'No se pudo enviar la solicitud: '+error.message:'Solicitud enviada. El administrador revisará tu pago.');requestBtn.disabled=false;};
  const refreshAdmin=$('refreshAdmin');if(refreshAdmin)refreshAdmin.onclick=loadAdminRequests;
  client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>{showSession(session);if(event==='PASSWORD_RECOVERY'&&resetPanel){resetPanel.hidden=false;msg(status,'Escribe tu nueva contraseña para terminar la recuperación.');openAccountView();}},0);});
  function openAccountView(){const view=document.getElementById('account');if(view){document.querySelectorAll('.view').forEach(x=>x.classList.toggle('active',x===view));document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',false));}}
  client.auth.getSession().then(({data,error})=>{if(error)msg(status,'No se pudo consultar la sesión.');else showSession(data.session);});
})();