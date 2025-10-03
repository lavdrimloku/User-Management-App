import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function UserDetails(){
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(r=>r.ok?r.json():Promise.reject('Failed'))
      .then(setUser)
      .catch(()=>setError('Could not load user'));
  }, [id]);

  if(error) return <div>{error}</div>;
  if(!user) return <div>Loading…</div>;

  const a = user.address || {};
  return (
    <div>
      <Link to="/users">← Back</Link>
      <h3 style={{marginTop:12}}>{user.name}</h3>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> <a href={`https://${user.website}`} target="_blank">{user.website}</a></p>
      <p><b>Address:</b> {`${a.street ?? ''} ${a.suite ?? ''}, ${a.city ?? ''} ${a.zipcode ?? ''}`}</p>
      <p><b>Company:</b> {user.company?.name}</p>
    </div>
  );
}
