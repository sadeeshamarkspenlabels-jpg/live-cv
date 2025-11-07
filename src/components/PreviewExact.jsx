import { forwardRef } from "react";

export default forwardRef(function PreviewExact({ data }, ref) {
  const B = data?.basics || {};
  const contact = [B.email, B.phone, B.location].filter(Boolean).join(" • ");

  const SectionTitle = ({ children }) => (
    <div className="mt-6">
      <div className="text-[12.8px] font-extrabold tracking-wider text-gray-800 uppercase">{children}</div>
      <div className="h-px bg-gray-300 mt-3 mb-2"></div>
    </div>
  );

  return (
    <div ref={ref} className="mx-auto bg-white" style={{ width: "210mm", minHeight: "297mm", padding: "14mm 16mm" }}>
      <div className="flex items-center gap-3 mb-8">
        {B.photo && <img src={B.photo} alt="" className="w-[28mm] h-[28mm] object-cover rounded-md" />}
        <div>
          <div className="text-[26px] font-extrabold tracking-wide uppercase text-gray-900">{B.fullName || "YOUR NAME"}</div>
          {B.title && <div className="text-[13px] font-bold uppercase text-gray-700 mt-0.5">{B.title}</div>}
          {contact && <div className="text-[11.5px] leading-normal text-gray-600 mt-2">{contact}</div>}
        </div>
      </div>

      <SectionTitle>Profile</SectionTitle>
      {B.summary && <p className="text-[12px] leading-[1.65] m-0">{B.summary}</p>}

      <SectionTitle>Summary of Work Competencies</SectionTitle>
      <div className="grid grid-cols-2 gap-[10mm]">
        <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
          {(data.competenciesLeft || []).map((s, i) => <li key={i} className="my-1">{s}</li>)}
        </ul>
        <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
          {(data.competenciesRight || []).map((s, i) => <li key={i} className="my-1">{s}</li>)}
        </ul>
      </div>

      <SectionTitle>Employment History</SectionTitle>
      <div>
        {(data.employmentHistory || []).map((row, i) => (
          <div key={i} className="flex justify-between text-[12px] leading-[1.6] my-1">
            <span className="font-semibold">{row.company}</span>
            <span className="text-gray-600">{row.period}</span>
          </div>
        ))}
      </div>

      <SectionTitle>Work Experience</SectionTitle>
      <div>
        {(data.workExperience || []).map((b, i) => (
          <div key={i} className="break-inside-avoid mb-3">
            <div className="text-[12.5px] font-bold uppercase">{b.companyBlockTitle}</div>
            <div className="text-[12px] font-semibold mb-1">{b.roleTitle}</div>
            {(b.projects || []).length > 0 && (
              <ul className="list-disc pl-6 text-[12px] leading-[1.6]">
                {b.projects.map((p, j) => <li key={j}>{p}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>

      <SectionTitle>Academic Qualifications</SectionTitle>
      <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
        {(data.academicQualifications || []).map((q, i) => <li key={i} className="my-1">{q}</li>)}
      </ul>

      <SectionTitle>Computer and Soft Skills</SectionTitle>
      <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
        {(data.computerAndSoftSkills || []).map((q, i) => <li key={i} className="my-1">{q}</li>)}
      </ul>

      <SectionTitle>Familiarized Documents</SectionTitle>
      <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
        {(data.familiarizedDocuments || []).map((q, i) => <li key={i} className="my-1">{q}</li>)}
      </ul>

      <SectionTitle>Professional Memberships</SectionTitle>
      <ul className="list-disc pl-6 text-[12px] leading-[1.55]">
        {(data.professionalMemberships || []).map((q, i) => <li key={i} className="my-1">{q}</li>)}
      </ul>
    </div>
  );
});
