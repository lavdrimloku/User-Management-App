import { Link } from 'react-router-dom';

export default function UserTable({users, onEdit, onDelete}){
  return (
    <div style={{overflowX:'auto'}}>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Company</th><th></th>
          </tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.company?.name ?? '-'}</td>
              <td style={{whiteSpace:'nowrap', display:'flex', gap:10}}>
                <Link to={`/users/${u.id}`}>Details</Link>
                {onEdit && <button onClick={()=>onEdit(u)}>Edit</button>}
                {onDelete && <button onClick={()=>onDelete(u.id)}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
