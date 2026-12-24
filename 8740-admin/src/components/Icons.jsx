import React from 'react';
const paths = {
  back:<path d="M14 5L7 12l7 7M7 12h13"/>,
  rocket:<path d="M9 12L11 8C13 4 17 3 21 3C21 7 20 11 16 13L12 15ZM9 12H5C5 10 6 8 8 8H11M12 15V19C14 19 16 18 16 16V13M3 21C4 21 7 21 8 20C9.10457 18.89543 9.10457 17.10457 8 16C6.89543 14.89543 5.10457 14.89543 4 16C3 17 3 20 3 21Z"/>,
  chat:<path d="M4 5h16v12H9l-5 4V5zm4 5h8m-8 4h5"/>,
  home:<path d="M12 21H8C5.79 21 4 19.21 4 17V11.82C4 10.66 4.5 9.56 5.37 8.8L9.37 5.3a4 4 0 0 1 5.26 0l4 3.5A4 4 0 0 1 20 11.82V17c0 2.21-1.79 4-4 4z"/>,
  complaints:<path d="M9 5c-2.2 0-4 1.8-4 4v8c0 2.2 1.8 4 4 4h6c2.2 0 4-1.8 4-4V9c0-2.2-1.8-4-4-4M9 5c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2C9.9 7 9 6.1 9 5Zm0 7h.01M9 16h.01M12 12h3M12 16h3"/>,
  projects:<path d="M4 6c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2zm10 0c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2h-2c-1.1 0-2-.9-2-2zM4 16c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2zm10 0c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v2c0 1.1-.9 2-2 2h-2c-1.1 0-2-.9-2-2z"/>,
  settings:<><circle cx="12" cy="12" r="3"/><path d="M19 13.8l1.4 1.1-1.6 2.8-1.8-.5a8 8 0 0 1-2.2 1.3l-.4 1.8h-3.2l-.4-1.8a8 8 0 0 1-2.2-1.3l-1.8.5-1.6-2.8 1.4-1.1a7 7 0 0 1 0-2.6L5.2 10l1.6-2.8 1.8.5a8 8 0 0 1 2.2-1.3l.4-1.8h3.2l.4 1.8A8 8 0 0 1 17 7.7l1.8-.5 1.6 2.8-1.4 1.2a7 7 0 0 1 0 2.6z"/></>,
  user:<path d="M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0ZM6 21a6 6 0 0 1 12 0"/>,
  mail:<path d="M7 19h10a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4ZM4 7l3 3c.64.64 1.72 1 3 1h4c1.28 0 2.36-.36 3-1l3-3"/>,
  copy:<><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1"/></>,
  telegram:<path d="M21 4 3 11l7 2 3 7 8-16ZM10 13l6-5"/>
};
export default function Icon({name,size=24}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.complaints}</svg>}
