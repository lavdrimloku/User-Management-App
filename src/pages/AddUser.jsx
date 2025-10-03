import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddUser(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', website:'' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = (v)=>{
    const e={};
    if(!v.name.trim()) e.name='Name is required';
    if(!v.email.trim()) e.email='Email is required';
    else if(!/^\S+@\S+\.\S+$/.test(v.email)) e.email='Invalid email';
    return e;
  };

  function submit(e){
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if(Object.keys(errs).length) return;

    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      phone: form.phone || '—',
      website: form.website || '—',
      company: { name: '—' },
      address: { street:'', suite:'', city:'', zipcode:'' }
    };
    navigate('/users', { state: { newUser } });
  }

  return (
    <form onSubmit={submit} style={{maxWidth:520}}>
      <h3>Add User</h3>
      <label>Name</label>
      <input value={form.name} onChange={e=>setForm(s=>({...s,name:e.target.value}))}/>
      {errors.name && <div style={{color:'#b00020',fontSize:13}}>{errors.name}</div>}

      <label style={{marginTop:10}}>Email</label>
      <input value={form.email} onChange={e=>setForm(s=>({...s,email:e.target.value}))}/>
      {errors.email && <div style={{color:'#b00020',fontSize:13}}>{errors.email}</div>}

      <label style={{marginTop:10}}>Phone</label>
      <input value={form.phone} onChange={e=>setForm(s=>({...s,phone:e.target.value}))}/>

      <label style={{marginTop:10}}>Website</label>
      <input value={form.website} onChange={e=>setForm(s=>({...s,website:e.target.value}))}/>

      <button style={{marginTop:16}}>Save</button>
    </form>
  );
}
