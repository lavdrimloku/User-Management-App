import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadUsers, addUser, updateUser, deleteUser } from '../store/usersSlice';
import SearchBar from '../components/SearchBar.jsx';
import UserTable from '../components/UserTable.jsx';
import { Link, useLocation } from 'react-router-dom';

export default function Users(){
  const dispatch = useDispatch();
  const { items: users, status, error } = useSelector(s => s.users);
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const location = useLocation();

  useEffect(() => {
    if (status === 'idle') dispatch(loadUsers());
  }, [status, dispatch]);

  // pick up newly-added user sent from AddUser (local only)
  useEffect(() => {
    if(location.state?.newUser){
      dispatch(addUser(location.state.newUser));
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, [location, dispatch]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const list = users.filter(u =>
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
    return [...list].sort((a,b)=>String(a[sortKey]).localeCompare(String(b[sortKey])));
  }, [users, query, sortKey]);

  // simple prompt-based edit
  function onEdit(user){
    const name = prompt('New name:', user.name);
    if(name == null) return;
    const email = prompt('New email:', user.email);
    if(email == null) return;
    dispatch(updateUser({ id: user.id, name, email }));
  }

  function onDelete(id){
    if(confirm('Delete this user?')) dispatch(deleteUser(id));
  }

  return (
    <>
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
        <SearchBar value={query} onChange={setQuery} />
        <label style={{marginLeft:'auto'}}>Sort:&nbsp;
          <select value={sortKey} onChange={e=>setSortKey(e.target.value)}>
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
        </label>
        <Link to="/add" style={{border:'1px solid #ddd', padding:'6px 10px', borderRadius:6}}>
          + Add User
        </Link>
      </div>

      {status === 'loading' && <div>Loading…</div>}
      {status === 'failed' && <div style={{color:'#b00020'}}>Error: {error}</div>}
      {status === 'succeeded' && (
        <>
          <UserTable users={filtered} onEdit={onEdit} onDelete={onDelete} />
          {filtered.length === 0 && (
            <div style={{marginTop:20, textAlign:'center', color:'#666'}}>
              No users found.
            </div>
          )}
        </>
      )}
    </>
  );
}
