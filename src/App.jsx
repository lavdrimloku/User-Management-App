import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Users from './pages/Users.jsx';
import UserDetails from './pages/UserDetails.jsx';
import AddUser from './pages/AddUser.jsx';

export default function App(){
  return (
    <div style={{maxWidth:1000, margin:'20px auto', padding:'0 16px'}}>
      <header style={{display:'flex', gap:16, alignItems:'center', marginBottom:16}}>
        <h2 style={{marginRight:'auto'}}>User Management</h2>
        <Link to="/users">Users</Link>
        <Link to="/add">Add User</Link>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/users" replace />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetails />} />
        <Route path="/add" element={<AddUser />} />
        <Route path="*" element={<div>Not found</div>} />
      </Routes>
    </div>
  );
}
