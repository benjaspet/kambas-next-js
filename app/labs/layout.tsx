import { ReactNode } from "react";
import TOC from "./TOC";

export default function LabsLayout({
 children,
}: Readonly<{ children: ReactNode }>) {
 return (
   <div className="d-flex flex-column flex-md-row gap-3 w-100 p-3">
     <aside className="flex-shrink-0" style={{ width: "100px" }}>
       <TOC />
     </aside>
     <main className="flex-grow-1 py-2 px-md-2" style={{ minWidth: 0 }}>
       {children}
     </main>
   </div>
);}
