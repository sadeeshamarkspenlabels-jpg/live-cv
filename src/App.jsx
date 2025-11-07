import FormExact from "./components/FormExact";
import PreviewExact from "./components/PreviewExact";
import { useTemplateData } from "./hooks/useTemplateData";
import { downloadServerPDF } from "./utils/pdf";
import { useRef } from "react";
import { useScaleToFit } from "./hooks/useScaleToFit";

export default function App() {
  const { data, setData } = useTemplateData();
  const previewRef = useRef(null);
  const { outerRef, innerStyle, outerStyle } = useScaleToFit(794); // A4 ~ 794px

  const handleDownload = async () => {
    await downloadServerPDF(data); // send the exact same object to the server
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 bg-white border-b z-50 w-full">
        <div className="mx-auto w-full  px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold">
            Live CV (Exact Template | JS)
          </h1>
          <button className="btn-primary" onClick={handleDownload}>
            Download (High-quality PDF)
          </button>
        </div>
      </header>

      <main className="mx-auto  grid md:grid-cols-2 gap-6 p-4">
        <section className="w-auto">
          <FormExact value={data} onChange={setData} />
        </section>
        {/* <section ref={outerRef} style={outerStyle} className="cv-scale-wrapper"><PreviewExact ref={previewRef} data={data} /></section> */}
        <div ref={outerRef} style={outerStyle} className="cv-scale-wrapper">
          {/* The *actual* A4 page is inside, scaled down to fit */}
          <div style={innerStyle} className="cv-scale-inner">
            <PreviewExact ref={previewRef} data={data} />
          </div>
        </div>
      </main>
    </div>
  );
}
