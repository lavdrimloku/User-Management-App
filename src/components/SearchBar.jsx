export default function SearchBar({value, onChange}){
  return (
    <input
      placeholder="Search by name or email..."
      value={value}
      onChange={(e)=>onChange(e.target.value)}
      style={{flex:1, padding:'8px 10px', border:'1px solid #ddd', borderRadius:6}}
    />
  );
}
