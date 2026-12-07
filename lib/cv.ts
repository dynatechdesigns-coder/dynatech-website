export const CV_SLOTS = [
  {id:"general",label:"General CV",filename:"General_CV.pdf"},
  {id:"software",label:"Software Development CV",filename:"Software_Development_CV.pdf"},
  {id:"cybersecurity",label:"Cybersecurity CV",filename:"Cybersecurity_CV.pdf"},
  {id:"ai-security",label:"AI Security CV",filename:"AI_Security_CV.pdf"},
  {id:"design",label:"Graphic Design & UI/UX CV",filename:"Design_CV.pdf"}
] as const;
export type CvId = typeof CV_SLOTS[number]["id"];
export const MAX_CV_BYTES = 4*1024*1024;
export function isCvId(id:unknown):id is CvId{return CV_SLOTS.some(s=>s.id===id);}
export type CvInfo={id:CvId;published:boolean;source:"pdf"|"link";url?:string;size?:number;updatedAt?:string};
