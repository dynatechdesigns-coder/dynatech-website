export const PUBLIC_PAGES=["/","/projects","/cybersecurity","/services","/creative","/about","/insights","/links","/contact"];
export function pageBucket(path:unknown):string|null {
 if(typeof path!=="string")return null;
 return (PUBLIC_PAGES.includes(path)||path==="/insights/article")?path:/^\/insights\/[a-z0-9-]{1,80}$/.test(path)?"/insights/article":null;
}
export type AnalyticsReport={days:number;views:number;visits:number;unique:number;today:number;newVisitors:number;returning:number;daily:{day:string;views:number;visits:number;unique:number}[];pages:{label:string;count:number}[];sources:{label:string;count:number}[];countries:{label:string;count:number}[];devices:{label:string;count:number}[]};
