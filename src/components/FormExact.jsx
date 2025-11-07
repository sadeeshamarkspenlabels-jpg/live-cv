import { useState } from "react";

export default function FormExact({ value, onChange }) {
  const set = (path, val) => {
    onChange(prev => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys.at(-1)] = val;
      return next;
    });
  };

  const addTo = (key, item) => onChange(prev => ({ ...prev, [key]: [ ...(prev[key]||[]), item ] }));
  const removeFrom = (key, idx) => onChange(prev => ({ ...prev, [key]: (prev[key]||[]).filter((_,i)=>i!==idx) }));

  // helpers for photo upload (DataURL)
  const onPhoto = e => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => set("basics.photo", ev.target.result);
    r.readAsDataURL(f);
  };

  // local inputs
  const [skillL, setSkillL] = useState("");
  const [skillR, setSkillR] = useState("");
  const [qual, setQual] = useState("");
  const [soft, setSoft] = useState("");
  const [doc, setDoc] = useState("");
  const [mem, setMem] = useState("");

  return (
    <div className="space-y-6">
      {/* BASICS */}
      <section className="rounded-2xl border p-4 shadow-sm bg-white">
        <h3 className="text-lg font-semibold mb-3">Basics</h3>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" placeholder="Full name" value={value.basics.fullName} onChange={e=>set("basics.fullName", e.target.value)} />
          <input className="input" placeholder="Title" value={value.basics.title} onChange={e=>set("basics.title", e.target.value)} />
          <input className="input" placeholder="Email" value={value.basics.email} onChange={e=>set("basics.email", e.target.value)} />
          <input className="input" placeholder="Phone" value={value.basics.phone} onChange={e=>set("basics.phone", e.target.value)} />
          <input className="input col-span-2" placeholder="Location" value={value.basics.location} onChange={e=>set("basics.location", e.target.value)} />
          <textarea className="input col-span-2 min-h-24" placeholder="Summary" value={value.basics.summary} onChange={e=>set("basics.summary", e.target.value)} />
        </div>
        <div className="mt-3">
          <label className="block text-sm mb-1">Photo</label>
          <input type="file" accept="image/*" onChange={onPhoto} />
        </div>
      </section>

      {/* COMPETENCIES */}
      <section className="rounded-2xl border p-4 shadow-sm bg-white">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex gap-2 mb-2">
              <input className="input flex-1" placeholder="Add left competency" value={skillL} onChange={e=>setSkillL(e.target.value)} />
              <button className="btn" onClick={()=>{ if(!skillL.trim())return; addTo("competenciesLeft", skillL.trim()); setSkillL(""); }}>Add</button>
            </div>
            <ul className="list-disc ml-5">{(value.competenciesLeft||[]).map((s,i)=>(
              <li key={i} className="group">{s}<button className="ml-2 text-xs text-gray-500 opacity-0 group-hover:opacity-100" onClick={()=>removeFrom("competenciesLeft", i)}>remove</button></li>
            ))}</ul>
          </div>
          <div>
            <div className="flex gap-2 mb-2">
              <input className="input flex-1" placeholder="Add right competency" value={skillR} onChange={e=>setSkillR(e.target.value)} />
              <button className="btn" onClick={()=>{ if(!skillR.trim())return; addTo("competenciesRight", skillR.trim()); setSkillR(""); }}>Add</button>
            </div>
            <ul className="list-disc ml-5">{(value.competenciesRight||[]).map((s,i)=>(
              <li key={i} className="group">{s}<button className="ml-2 text-xs text-gray-500 opacity-0 group-hover:opacity-100" onClick={()=>removeFrom("competenciesRight", i)}>remove</button></li>
            ))}</ul>
          </div>
        </div>
      </section>

      {/* EMPLOYMENT HISTORY */}
      <EmploymentHistory value={value.employmentHistory} onChange={v=>onChange(prev=>({ ...prev, employmentHistory: v }))} />

      {/* WORK EXPERIENCE */}
      <WorkExperience value={value.workExperience} onChange={v=>onChange(prev=>({ ...prev, workExperience: v }))} />

      {/* SIMPLE LIST SECTIONS */}
      <SimpleList title="Academic Qualifications" items={value.academicQualifications} setItems={v=>onChange(prev=>({ ...prev, academicQualifications: v }))} draft={qual} setDraft={setQual} />
      <SimpleList title="Computer and Soft Skills" items={value.computerAndSoftSkills} setItems={v=>onChange(prev=>({ ...prev, computerAndSoftSkills: v }))} draft={soft} setDraft={setSoft} />
      <SimpleList title="Familiarized Documents" items={value.familiarizedDocuments} setItems={v=>onChange(prev=>({ ...prev, familiarizedDocuments: v }))} draft={doc} setDraft={setDoc} />
      <SimpleList title="Professional Memberships" items={value.professionalMemberships} setItems={v=>onChange(prev=>({ ...prev, professionalMemberships: v }))} draft={mem} setDraft={setMem} />
    </div>
  );
}

function EmploymentHistory({ value = [], onChange }) {
  const add = () => onChange([ ...value, { company: "", period: "" } ]);
  const rm = (i) => onChange(value.filter((_,j)=>j!==i));
  const setField = (i, k, v) => onChange(value.map((row, j)=> j===i ? { ...row, [k]: v } : row));

  return (
    <section className="rounded-2xl border p-4 shadow-sm bg-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Employment History</h3>
        <button className="btn" onClick={add}>+ Add</button>
      </div>
      <div className="mt-3 space-y-3">
        {value.map((row,i)=>(
          <div key={i} className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Company" value={row.company} onChange={e=>setField(i,"company",e.target.value)} />
            <input className="input" placeholder="Period (e.g. 2019 – 2023)" value={row.period} onChange={e=>setField(i,"period",e.target.value)} />
            <div className="col-span-2 text-right">
              <button className="text-sm text-red-600" onClick={()=>rm(i)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WorkExperience({ value = [], onChange }) {
  const addBlock = () => onChange([ ...value, { companyBlockTitle: "", roleTitle: "", projects: [] } ]);
  const rmBlock = (i) => onChange(value.filter((_,j)=>j!==i));
  const setBlock = (i, k, v) => onChange(value.map((row, j)=> j===i ? { ...row, [k]: v } : row));

  const addProject = (i, txt) => setBlock(i, "projects", [ ...(value[i].projects||[]), txt ]);
  const rmProject = (i, j) => setBlock(i, "projects", value[i].projects.filter((_,idx)=>idx!==j));

  return (
    <section className="rounded-2xl border p-4 shadow-sm bg-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Work Experience</h3>
        <button className="btn" onClick={addBlock}>+ Add Company</button>
      </div>
      <div className="mt-3 space-y-4">
        {value.map((b,i)=>(
          <div key={i} className="rounded-xl border p-3">
            <input className="input mb-2" placeholder="COMPANY (UPPERCASE)" value={b.companyBlockTitle} onChange={e=>setBlock(i,"companyBlockTitle",e.target.value)} />
            <input className="input mb-2" placeholder="Role title" value={b.roleTitle} onChange={e=>setBlock(i,"roleTitle",e.target.value)} />

            <ProjectList
              items={b.projects||[]}
              onAdd={(txt)=>addProject(i, txt)}
              onRemove={(j)=>rmProject(i,j)}
            />

            <div className="text-right mt-2">
              <button className="text-sm text-red-600" onClick={()=>rmBlock(i)}>Remove Company</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectList({ items, onAdd, onRemove }) {
  const [draft, setDraft] = useState("");
  return (
    <div className="mt-2">
      <div className="flex gap-2">
        <input className="input flex-1" placeholder="Add project/bullet" value={draft} onChange={e=>setDraft(e.target.value)} />
        <button className="btn" onClick={()=>{ if(!draft.trim())return; onAdd(draft.trim()); setDraft(""); }}>Add</button>
      </div>
      <ul className="list-disc ml-5 mt-2 space-y-1">
        {(items||[]).map((b,i)=>(
          <li key={i} className="group">
            {b}
            <button className="ml-2 text-xs text-gray-500 opacity-0 group-hover:opacity-100" onClick={()=>onRemove(i)}>remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SimpleList({ title, items = [], setItems, draft, setDraft }) {
  const add = () => { if(!draft.trim()) return; setItems([ ...items, draft.trim() ]); setDraft(""); };
  const rm = (i) => setItems(items.filter((_,j)=>j!==i));
  return (
    <section className="rounded-2xl border p-4 shadow-sm bg-white">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="flex gap-2">
          <input className="input" placeholder={`Add to ${title}`} value={draft} onChange={e=>setDraft(e.target.value)} />
          <button className="btn" onClick={add}>Add</button>
        </div>
      </div>
      <ul className="list-disc ml-5 mt-3 space-y-1">
        {items.map((q,i)=>(
          <li key={i} className="group">
            {q}
            <button className="ml-2 text-xs text-gray-500 opacity-0 group-hover:opacity-100" onClick={()=>rm(i)}>remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
