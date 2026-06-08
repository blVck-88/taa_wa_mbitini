import{b as r,j as e,L as o,H as d}from"./app-B2nuQM53.js";import{c as t}from"./createLucideIcon-C8Qx_DR3.js";import{F as h}from"./file-text-BSWoDcGX.js";/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],x=t("calendar",l);/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}]],c=t("file",m);/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],y=t("layout-dashboard",p);/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",key:"q8bfy3"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",key:"1853fq"}],["path",{d:"M8 6v8",key:"15ugcq"}]],f=t("megaphone",g);/**
 * @license lucide-react v1.17.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],v=t("settings",j);function u(){const{url:s}=r(),n=a=>s.startsWith(a),i=[{name:"Dashboard",path:"/admin/dashboard",icon:e.jsx(y,{size:20})},{name:"Pages",path:"/admin/pages",icon:e.jsx(c,{size:20})},{name:"Blog Posts",path:"/admin/posts",icon:e.jsx(h,{size:20})},{name:"Events",path:"/admin/events",icon:e.jsx(x,{size:20})},{name:"Documents",path:"/admin/documents",icon:e.jsx(c,{size:20})},{name:"Announcements",path:"/admin/announcements",icon:e.jsx(f,{size:20})},{name:"Settings",path:"/admin/settings",icon:e.jsx(v,{size:20})}];return e.jsxs("aside",{className:"w-64 bg-gray-900 text-white min-h-screen flex flex-col shadow-lg",children:[e.jsx("div",{className:"p-4 flex items-center justify-center border-b border-gray-800",children:e.jsx("span",{className:"text-xl font-bold tracking-wider",children:"CMS Admin"})}),e.jsx("nav",{className:"flex-1 mt-6 px-4 space-y-2",children:i.map(a=>e.jsxs(o,{href:a.path,className:`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${n(a.path)?"bg-blue-600 text-white":"text-gray-300 hover:bg-gray-800 hover:text-white"}`,children:[a.icon,e.jsx("span",{className:"font-medium",children:a.name})]},a.name))}),e.jsx("div",{className:"p-4 border-t border-gray-800",children:e.jsx(o,{href:"/",className:"flex items-center gap-2 text-gray-400 hover:text-white transition-colors",children:"← Back to Website"})})]})}function k({user:s,header:n,children:i,title:a}){return e.jsxs("div",{className:"flex h-screen bg-gray-100 overflow-hidden",children:[a&&e.jsx(d,{title:a}),e.jsx(u,{}),e.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden",children:[e.jsxs("header",{className:"bg-white shadow-sm z-10 py-4 px-6 flex justify-between items-center",children:[e.jsx("div",{children:n&&e.jsx("h2",{className:"font-semibold text-xl text-gray-800 leading-tight",children:n})}),e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("span",{className:"text-gray-600 text-sm",children:["Welcome, ",s==null?void 0:s.name]}),e.jsx(o,{href:route("logout"),method:"post",as:"button",className:"text-sm text-red-600 hover:underline",children:"Log Out"})]})]}),e.jsx("main",{className:"flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6",children:e.jsx("div",{className:"max-w-7xl mx-auto",children:i})})]})]})}export{k as A};
