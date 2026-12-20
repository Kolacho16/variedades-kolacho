(function(){
  const url=window.MUSIK_SUPABASE_URL, key=window.MUSIK_SUPABASE_ANON_KEY;
  const status=document.getElementById('authStatus');
  const email=document.getElementById('authEmail');
  const password=document.getElementById('authPassword');
  const login=document.getElementById('authLogin');
  const signup=document.getElementById('authSignup');
  const logout=document.getElementById('authLogout');
  const account=document.getElementById('accountEmail');
  if(!status)return;
  const configured=url && key && !url.includes('PEGA_AQUI') && !key.includes('PEGA_AQUI');
  if(!configured || !window.supabase){status.textContent='Registro e inicio de sesión: falta conectar el proyecto Supabase de MUSI K.';[login,signup,logout].forEach(b=>b.disabled=true);return;}
  const client=window.supabase.createClient(url,key);
  function showSession(session){
    const user=session?.user;
    account.textContent=user?user.email:'No has iniciado sesión';
    status.textContent=user?'Sesión iniciada correctamente.':'Ingresa con tu correo o crea una cuenta.';
    login.hidden=!!user;signup.hidden=!!user;logout.hidden=!user;
  }
  async function refresh(){const {data,error}=await client.auth.getSession();if(error){status.textContent='No se pudo consultar la sesión.';return;}showSession(data.session);}
  login.onclick=async()=>{const {error}=await client.auth.signInWithPassword({email:email.value.trim(),password:password.value});status.textContent=error?'No se pudo iniciar sesión: '+error.message:'Inicio de sesión correcto.';if(!error)await refresh();};
  signup.onclick=async()=>{const {data,error}=await client.auth.signUp({email:email.value.trim(),password:password.value});status.textContent=error?'No se pudo crear la cuenta: '+error.message:(data.session?'Cuenta creada correctamente.':'Revisa tu correo para confirmar la cuenta.');await refresh();};
  logout.onclick=async()=>{const {error}=await client.auth.signOut();status.textContent=error?'No se pudo cerrar sesión.':'Sesión cerrada.';await refresh();};
  client.auth.onAuthStateChange((_event,session)=>showSession(session));
  refresh();
})();