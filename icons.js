const ICONS = {
physics:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><path id="op1" d="M8 32a24 10.5 0 1 0 48 0a24 10.5 0 1 0 -48 0"/><path id="op2" d="M8 32a24 10.5 0 1 0 48 0a24 10.5 0 1 0 -48 0"/></defs>
<g opacity=".8" stroke="currentColor" stroke-width="2">
  <ellipse cx="32" cy="32" rx="24" ry="10.5"/>
  <ellipse cx="32" cy="32" rx="24" ry="10.5" transform="rotate(62 32 32)"/>
  <ellipse cx="32" cy="32" rx="24" ry="10.5" transform="rotate(122 32 32)"/>
</g>
<circle class="lf-core" cx="32" cy="32" r="6" fill="currentColor"/>
<circle r="3.4" fill="currentColor"><animateMotion dur="3.4s" repeatCount="indefinite"><mpath href="#op1"/></animateMotion></circle>
<circle r="2.6" fill="currentColor" opacity=".8"><animateMotion dur="4.6s" begin="-1.6s" repeatCount="indefinite"><mpath href="#op2"/></animateMotion></circle>
</svg>`,
english:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs><path id="gp" d="M12 32a20 20 0 1 0 40 0a20 20 0 1 0 -40 0"/></defs>
<circle cx="32" cy="32" r="20" stroke="currentColor" stroke-width="2"/>
<ellipse cx="32" cy="32" rx="9.5" ry="20" stroke="currentColor" stroke-width="1.7" opacity=".7"/>
<path d="M13 26h38M13 38h38" stroke="currentColor" stroke-width="1.7" opacity=".7" stroke-linecap="round"/>
<text x="32" y="39" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor" font-family="Vazirmatn,sans-serif">آ</text>
<circle r="3.2" fill="currentColor"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#gp"/></animateMotion></circle>
</svg>`,
religion:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32 16c-4-3.4-9.6-4.6-16-4.2v36c6.4-.4 12 .8 16 4.2 4-3.4 9.6-4.6 16-4.2v-36c-6.4-.4-12 .8-16 4.2z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M32 16v36" stroke="currentColor" stroke-width="2"/>
<path d="M20 22c3-.3 6 0 8.5 1M20 30c3-.3 6 0 8.5 1M35.5 23c2.5-1 5.5-1.3 8.5-1M35.5 31c2.5-1 5.5-1.3 8.5-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity=".75">
<animate attributeName="opacity" values=".25;.85;.25" dur="2.6s" repeatCount="indefinite"/></path>
<path d="M32 8l1.8 4.6L38 14l-4.2 1.4L32 20l-1.8-4.6L26 14l4.2-1.4z" fill="currentColor">
<animate attributeName="opacity" values=".4;1;.4" dur="2s" repeatCount="indefinite"/></path>
</svg>`,
chemistry:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M26 8h12M29 8v14L16.5 44a6.5 6.5 0 0 0 5.6 9.8h19.8A6.5 6.5 0 0 0 47.5 44L35 22V8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M21.5 38h21l5 6a6.5 6.5 0 0 1-5.6 9.8H22.1A6.5 6.5 0 0 1 16.5 44z" fill="currentColor" opacity=".3"/>
<circle cx="27" cy="46" r="2.2" fill="currentColor"><animate attributeName="cy" values="49;36" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/></circle>
<circle cx="35" cy="47" r="1.7" fill="currentColor"><animate attributeName="cy" values="50;37" dur="2.9s" begin="-1s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.9s" begin="-1s" repeatCount="indefinite"/></circle>
<circle cx="31" cy="45" r="1.4" fill="currentColor"><animate attributeName="cy" values="48;34" dur="2.5s" begin="-.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="-.5s" repeatCount="indefinite"/></circle>
</svg>`,
biology:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22 6c0 18 20 34 20 52M42 6C42 24 22 40 22 58" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
<animate attributeName="stroke-dasharray" values="0 200;200 0" dur="3.2s" repeatCount="indefinite"/></path>
<path d="M24 14h16M23 22h18M22 30h20M22 38h20M23 46h18M24 54h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75">
<animate attributeName="opacity" values=".2;.9;.2" dur="2.4s" repeatCount="indefinite"/></path>
</svg>`,
farsi:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 50c8-2 14-8 20-16 5-6.6 10-13.4 18-18l-4 8c-6 10-14 20-24 24-4 1.6-7.6 2.2-10 2z" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M34 34c4 1 8 4 9.5 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
<path d="M12 57c10 2.6 30 2.6 40 0" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="46" stroke-dashoffset="46">
<animate attributeName="stroke-dashoffset" values="46;0;0;-46" keyTimes="0;.4;.75;1" dur="3.6s" repeatCount="indefinite"/></path>
</svg>`,
earthquake:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 34h10l4-12 6 24 6-30 6 24 4-8 4 2h12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="120" stroke-dashoffset="120">
<animate attributeName="stroke-dashoffset" values="120;0;0;-120" keyTimes="0;.45;.8;1" dur="3.4s" repeatCount="indefinite"/></path>
<circle cx="32" cy="34" r="6" stroke="currentColor" stroke-width="1.6" opacity=".6"><animate attributeName="r" values="4;16" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="1.8s" repeatCount="indefinite"/></circle>
<circle cx="32" cy="34" r="6" stroke="currentColor" stroke-width="1.6" opacity=".6"><animate attributeName="r" values="4;16" dur="1.8s" begin="-.9s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="1.8s" begin="-.9s" repeatCount="indefinite"/></circle>
</svg>`
};

