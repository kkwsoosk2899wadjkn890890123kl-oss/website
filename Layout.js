import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Inter:wght@300;400&display=swap');

        :root {
          --bone-white: #f5f5dc;
          --silver: #c0c0c0;
          --blood-red: #8b0000;
          --crimson: #dc143c;
          --dark-bg: #0a0a0a;
        }
        
        body {
          background-color: var(--dark-bg);
          color: var(--bone-white);
          font-family: 'Inter', sans-serif;
          font-weight: 300;
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: 'Cinzel', serif;
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        
        .glitch {
          animation: glitch 5s linear infinite;
        }

        @keyframes glitch {
          2%, 64% {
            transform: translate(2px, 0) skew(0deg);
          }
          4%, 60% {
            transform: translate(-2px, 0) skew(0deg);
          }
          62% {
            transform: translate(0, 0) skew(5deg);
          }
        }

        .glitch:before,
        .glitch:after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
          overflow: hidden;
        }

        .glitch:before {
          left: 2px;
          text-shadow: -2px 0 var(--blood-red);
          animation: noise-anim-2 3s linear infinite alternate-reverse;
        }

        .glitch:after {
          left: -2px;
          text-shadow: -2px 0 var(--crimson), 2px 2px var(--blood-red);
          animation: noise-anim 2s linear infinite alternate-reverse;
        }

        @keyframes noise-anim {
          0% { clip-path: inset(21% 0 78% 0); }
          20% { clip-path: inset(91% 0 1% 0); }
          40% { clip-path: inset(42% 0 54% 0); }
          60% { clip-path: inset(89% 0 4% 0); }
          80% { clip-path: inset(46% 0 44% 0); }
          100% { clip-path: inset(71% 0 22% 0); }
        }

        @keyframes noise-anim-2 {
          0% { clip-path: inset(92% 0 3% 0); }
          20% { clip-path: inset(3% 0 89% 0); }
          40% { clip-path: inset(43% 0 48% 0); }
          60% { clip-path: inset(84% 0 4% 0); }
          80% { clip-path: inset(21% 0 71% 0); }
          100% { clip-path: inset(82% 0 1% 0); }
        }

        .flicker {
          animation: flicker 3s infinite;
        }

        @keyframes flicker {
          0%, 18%, 22%, 25%, 53%, 57%, 100% {
            text-shadow:
              0 0 4px #fff,
              0 0 11px #fff,
              0 0 19px #fff,
              0 0 40px var(--crimson),
              0 0 80px var(--crimson),
              0 0 90px var(--crimson),
              0 0 100px var(--crimson),
              0 0 150px var(--crimson);
          }
          20%, 24%, 55% {       
            text-shadow: none;
          }
        }
        
        .text-bone-white { color: var(--bone-white); }
        .text-silver { color: var(--silver); }
        .text-blood-red { color: var(--blood-red); }
        .bg-blood-red { background-color: var(--blood-red); }
        .hover\\:bg-crimson:hover { background-color: var(--crimson); }
        .border-blood-red { border-color: var(--blood-red); }
        .hover\\:border-blood-red:hover { border-color: var(--blood-red); }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: var(--blood-red) #000;
        }
        
        *::-webkit-scrollbar { width: 8px; }
        *::-webkit-scrollbar-track { background: #000; }
        *::-webkit-scrollbar-thumb {
          background: var(--blood-red);
          border-radius: 4px;
          box-shadow: 0 0 10px var(--blood-red);
        }
        *::-webkit-scrollbar-thumb:hover { background: var(--crimson); }
      `}</style>
      {children}
    </div>
  );
}