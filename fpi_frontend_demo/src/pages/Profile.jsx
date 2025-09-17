import React, { useState } from "react";

export default function Profile(){
  const [profile, setProfile] = useState({
    name: "Researcher",
    email: "researcher@fpi.edu.ng",
    role: "Analyst",
    department: "Data Science"
  });
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(profile);

  const save = ()=> { setProfile(form); setEdit(false); };

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      <div className="bg-white p-5 rounded shadow">
        {!edit ? (
          <>
            <div><strong>Name:</strong> {profile.name}</div>
            <div><strong>Email:</strong> {profile.email}</div>
            <div><strong>Role:</strong> {profile.role}</div>
            <div className="mt-4">
              <button onClick={()=>{setForm(profile); setEdit(true)}} className="px-3 py-2 bg-green-600 text-white rounded">Edit</button>
            </div>
          </>
        ) : (
          <>
            <input className="w-full p-2 border rounded mb-2" value={form.name} onChange={e=>setForm({...form, name: e.target.value})}/>
            <input className="w-full p-2 border rounded mb-2" value={form.email} onChange={e=>setForm({...form, email: e.target.value})}/>
            <input className="w-full p-2 border rounded mb-2" value={form.role} onChange={e=>setForm({...form, role: e.target.value})}/>
            <div className="flex gap-2">
              <button onClick={save} className="px-3 py-2 bg-green-600 text-white rounded">Save</button>
              <button onClick={()=>setEdit(false)} className="px-3 py-2 border rounded">Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
