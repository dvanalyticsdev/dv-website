import React from 'react';

export type RoadmapGlyphType =
  | 'excel'
  | 'sql'
  | 'bi'
  | 'sas'
  | 'python'
  | 'math'
  | 'git'
  | 'cloud'
  | 'ml'
  | 'dl'
  | 'nlp'
  | 'llm'
  | 'rag'
  | 'agent'
  | 'arch'
  | 'api'
  | 'frontend'
  | 'integrate'
  | 'devops'
  | 'mlops'
  | 'llmops'
  | 'security'
  | 'eval'
  | 'dataeng'
  | 'consult'
  | 'prototype'
  | 'transform'
  | 'capstone'
  | 'star';

const OpenAIPath = () => (
  <path
    fill="#0F172A"
    d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
  />
);

/**
 * Renders an official tool logo or matching subject icon centered at (0, 0)
 * inside a ~116x74 SVG bounding box (matching the APIDS HomeLearningRoadmap scale).
 */
export const RoadmapNodeIcon: React.FC<{ glyph: RoadmapGlyphType }> = ({ glyph }) => {
  switch (glyph) {
    case 'excel':
      return (
        <g>
          <image href="/tools/excel.png" x="-52" y="-26" width="50" height="50" preserveAspectRatio="xMidYMid meet" />
          <g transform="translate(4, -25) scale(2.05)">
            <OpenAIPath />
          </g>
        </g>
      );

    case 'sql':
      return (
        <g transform="translate(-32, -35) scale(1.55)">
          <path d="M16 7C25 11 40 12 49 16C43 22 31 24 21 29C14 33 12 39 19 45C25 50 37 49 41 44" stroke="#CC292B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M20 9L38 45M26 11L32 47M33 12L25 46M40 14L19 43M46 16L15 39" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M17 16C26 17 37 18 46 21M16 24C25 24 36 25 43 28M15 33C23 32 33 33 41 36M17 41C24 41 33 41 39 43" stroke="#CC292B" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="32" cy="11.5" rx="16" ry="4.2" stroke="#CC292B" strokeWidth="2.2" fill="#FEF2F2" fillOpacity="0.45" />
        </g>
      );

    case 'bi':
      return (
        <g>
          <image href="/tools/power-bi.svg" x="-54" y="-28" width="50" height="54" preserveAspectRatio="xMidYMid meet" />
          <image href="/tools/tableau.svg" x="2" y="-28" width="54" height="54" preserveAspectRatio="xMidYMid meet" />
        </g>
      );

    case 'sas':
      return (
        <image href="/tools/sas.png" x="-56" y="-28" width="112" height="56" preserveAspectRatio="xMidYMid meet" />
      );

    case 'python':
      return (
        <g transform="translate(-34, -34) scale(0.62)">
          <path fill="#387EB8" d="M54.9 6.5c-24.6 0-23.1 10.7-23.1 10.7l.03 11.1h23.5v3.3H22.5S6.5 29.8 6.5 55s14 24.3 14 24.3h8.3V67.6s-.45-14 13.8-14h23.8s13.4.2 13.4-12.9V19.6S81.8 6.5 54.9 6.5zM41.7 14.1a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z" />
          <path fill="#FFC331" d="M55.1 103.5c24.6 0 23.1-10.7 23.1-10.7l-.03-11.1H54.7v-3.3h32.8s16 1.8 16-23.4-14-24.3-14-24.3h-8.3v11.7s.45 14-13.8 14H43.6s-13.4-.2-13.4 12.9v21.1s-2 13.1 24.9 13.1zm13.2-7.6a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z" />
        </g>
      );

    case 'math':
      return (
        <g>
          <rect x="-42" y="-30" width="84" height="60" rx="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
          <line x1="-30" y1="18" x2="32" y2="18" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-26" y1="-18" x2="-26" y2="20" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M-24 17C-13 17 -9 -14 2 -14C13 -14 17 17 28 17" fill="#3B82F6" fillOpacity="0.22" stroke="#1D4ED8" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="2" y1="-14" x2="2" y2="17" stroke="#EF5323" strokeWidth="2" strokeDasharray="3 3" />
          <text x="20" y="-12" fill="#1D4ED8" fontSize="15" fontWeight="900" fontFamily="Inter, sans-serif">Σ</text>
        </g>
      );

    case 'git':
      return (
        <g>
          <image href="/tools/git.svg" x="-54" y="-27" width="52" height="52" preserveAspectRatio="xMidYMid meet" />
          <image href="/tools/linux.svg" x="2" y="-28" width="52" height="54" preserveAspectRatio="xMidYMid meet" />
        </g>
      );

    case 'dataeng':
      return (
        <g>
          <g transform="translate(-58, -22) scale(0.95)">
            <text x="0" y="12" fontSize="8.5" fontWeight="700" fill="#475569" fontFamily="Inter, sans-serif" letterSpacing="0.06em">APACHE</text>
            <text x="0" y="33" fontSize="22" fontWeight="900" fill="#0F172A" fontFamily="Inter, sans-serif" letterSpacing="-0.03em">Spark</text>
            <path d="M74 4L77.5 12L86 13.5L79.5 19L81 27.5L74 23L67 27.5L68.5 19L62 13.5L70.5 12L74 4Z" fill="#E25A1C" />
            <path d="M74 10L75.8 14.5L80.5 15.2L77 18.2L77.8 22.5L74 20.2L70.2 22.5L71 18.2L67.5 15.2L72.2 14.5L74 10Z" fill="#FDE047" />
          </g>
          <g transform="translate(26, -18) scale(1.5)">
            <path fill="#FF3621" d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308z" />
          </g>
        </g>
      );

    case 'cloud':
      return (
        <g>
          <image href="/tools/aws.svg" x="-58" y="-22" width="40" height="40" preserveAspectRatio="xMidYMid meet" />
          <image href="/tools/azure.svg" x="-16" y="-24" width="36" height="38" preserveAspectRatio="xMidYMid meet" />
          <image href="/tools/google-cloud.svg" x="22" y="-24" width="38" height="38" preserveAspectRatio="xMidYMid meet" />
        </g>
      );

    case 'ml':
      return (
        <g transform="translate(-46, -42) scale(4.2)">
          <path fill="#3499CD" d="M3.116 10.806c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486z" />
          <path fill="#F7931E" d="M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088 2.93-2.93 2.66-8.04.888-9.812-1.019-1.02-2.209-1.214-3.696-1.185z" />
          <text x="15.2" y="12.2" textAnchor="middle" fontSize="3.4" fontWeight="700" fill="#111827" fontFamily="Inter, sans-serif">scikit</text>
          <text x="15.2" y="15.7" textAnchor="middle" fontSize="4.1" fontWeight="900" fill="#111827" fontFamily="Inter, sans-serif">learn</text>
        </g>
      );

    case 'dl':
      return (
        <g transform="translate(-33, -33) scale(2.75)">
          <path fill="#FF6F00" d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z" />
        </g>
      );

    case 'nlp':
      return (
        <g transform="translate(-33, -33) scale(2.75)">
          <circle cx="12" cy="11.5" r="9.8" fill="#1F2937" />
          <path fill="#FFD21E" d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32l-.02.006-.044.026-.01.008-.03.024-.035.036-.032.04a1 1 0 0 0-.058.09l-.014.025-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18l-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022l-.216.087-.125.063-.13.074-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212l-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624" />
        </g>
      );

    case 'llm':
      return (
        <g transform="translate(-32, -32) scale(2.65)">
          <OpenAIPath />
        </g>
      );

    case 'rag':
      return (
        <g>
          {/* Vector DB + Semantic Search Lens */}
          <rect x="-42" y="-26" width="44" height="52" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
          <ellipse cx="-20" cy="-12" rx="13" ry="5" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
          <path d="M-33 -12V10C-33 13 -27 16 -20 16C-13 16 -7 13 -7 10V-12" stroke="#059669" strokeWidth="2" fill="none" />
          <path d="M-33 -1C-33 2 -27 5 -20 5C-13 5 -7 2 -7 -1" stroke="#059669" strokeWidth="1.8" fill="none" />
          <circle cx="20" cy="-2" r="18" fill="#FFFFFF" stroke="#047857" strokeWidth="3.5" />
          <path d="M33 11L44 22" stroke="#047857" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M20 -11L22.5 -4.5L29 -2L22.5 0.5L20 7L17.5 0.5L11 -2L17.5 -4.5Z" fill="#F59E0B" />
        </g>
      );

    case 'agent':
      return (
        <g>
          <g transform="translate(-40, -34) scale(1.6)">
            <path d="M12 3C7 3 4 7 4 12C4 16 7 20 12 21L16 17C16 14 15 11 17 8C18 6 16 3 12 3Z" fill="#15803D" />
            <path d="M16 7L22 9L16 11.5Z" fill="#F59E0B" />
            <circle cx="11.5" cy="7.5" r="1.5" fill="#FFFFFF" />
            <circle cx="12" cy="7.5" r="0.8" fill="#0F172A" />
            <path d="M8 14L13 18L10 22" stroke="#166534" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
          <g transform="translate(8, -32) scale(1.42)">
            <path fill="#1C3C3C" d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z" />
          </g>
          <text x="0" y="28" textAnchor="middle" fontSize="15.5" fontWeight="800" fill="#0F172A" fontFamily="Inter, sans-serif">LangChain</text>
        </g>
      );

    case 'arch':
      return (
        <g>
          <rect x="-44" y="-28" width="32" height="22" rx="6" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" />
          <rect x="12" y="-28" width="32" height="22" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.5" />
          <rect x="-18" y="8" width="36" height="22" rx="6" fill="#051F40" />
          <path d="M-28 -6V19H-18M28 -6V19H18M-12 -17H12" stroke="#475569" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="-28" cy="-17" r="3.5" fill="#EA580C" />
          <circle cx="28" cy="-17" r="3.5" fill="#1D4ED8" />
          <circle cx="0" cy="19" r="3.5" fill="#38BDF8" />
        </g>
      );

    case 'api':
      return (
        <image href="/tools/fastapi.svg" x="-32" y="-32" width="64" height="64" preserveAspectRatio="xMidYMid meet" />
      );

    case 'frontend':
      return (
        <image href="/tools/react.svg" x="-34" y="-34" width="68" height="68" preserveAspectRatio="xMidYMid meet" />
      );

    case 'integrate':
      return (
        <g>
          <circle cx="0" cy="0" r="16" fill="#051F40" />
          <text x="0" y="4.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFFFFF" fontFamily="Inter, sans-serif">MCP</text>
          <line x1="-16" y1="0" x2="-34" y2="0" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <line x1="16" y1="0" x2="34" y2="0" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="0" y1="-16" x2="0" y2="-28" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <line x1="0" y1="16" x2="0" y2="28" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-40" cy="0" r="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="40" cy="0" r="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="0" cy="-31" r="6.5" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
          <circle cx="0" cy="31" r="6.5" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" />
        </g>
      );

    case 'devops':
      return (
        <g>
          <image href="/tools/docker.svg" x="-56" y="-28" width="54" height="54" preserveAspectRatio="xMidYMid meet" />
          <image href="/tools/kubernetes.svg" x="2" y="-28" width="54" height="54" preserveAspectRatio="xMidYMid meet" />
        </g>
      );

    case 'mlops':
      return (
        <g transform="translate(-48, -32) scale(1.5)">
          <path d="M21 12C14 12 9 16 9 21C9 26 14 30 21 30C27.5 30 36.5 12 43 12C50 12 55 16 55 21C55 26 50 30 43 30C36.5 30 27.5 12 21 12Z" stroke="#0284C7" strokeWidth="5.2" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'llmops':
      return (
        <g transform="translate(-48, -32) scale(1.5)">
          <path d="M21 12C14 12 9 16 9 21C9 26 14 30 21 30C27.5 30 36.5 12 43 12C50 12 55 16 55 21C55 26 50 30 43 30C36.5 30 27.5 12 21 12Z" stroke="#7C3AED" strokeWidth="5.2" strokeLinecap="round" fill="none" />
        </g>
      );

    case 'security':
      return (
        <g>
          <path d="M0 -34L28 -22V2C28 20 15 30 0 36C-15 30 -28 20 -28 2V-22L0 -34Z" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3.2" strokeLinejoin="round" />
          <rect x="-11" y="-2" width="22" height="17" rx="4" fill="#7C3AED" />
          <path d="M-6 -2V-8A6 6 0 0 1 6 -8V-2" stroke="#7C3AED" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="0" cy="6.5" r="2.5" fill="#FFFFFF" />
        </g>
      );

    case 'eval':
      return (
        <g>
          <circle cx="0" cy="2" r="28" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
          <path d="M-18 10A20 20 0 1 1 18 10" stroke="#A78BFA" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M0 4L14 -10" stroke="#EF5323" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="0" cy="4" r="4" fill="#051F40" />
          <path d="M-8 18L-2 24L10 12" stroke="#10B981" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'consult':
      return (
        <g transform="translate(-44, -34) scale(1.4)">
          <circle cx="17" cy="14" r="5" fill="#051F40" />
          <path d="M9 40V25C9 21.5 12 20 17 20C22 20 25 21.5 25 25V40" fill="#051F40" />
          <rect x="30" y="9" width="27" height="22" rx="3.5" stroke="#051F40" strokeWidth="2.4" fill="#FFFFFF" />
          <rect x="35" y="21" width="4.2" height="6" rx="1" fill="#1D4ED8" />
          <rect x="41.5" y="17" width="4.2" height="10" rx="1" fill="#EF5323" />
          <rect x="48" y="13.5" width="4.2" height="13.5" rx="1" fill="#051F40" />
        </g>
      );

    case 'prototype':
      return (
        <g>
          <circle cx="0" cy="-6" r="22" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
          <path d="M4 -20L-10 0H1L-4 14L10 -6H-1L4 -20Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="-12" y="20" width="24" height="6" rx="3" fill="#051F40" />
          <rect x="-8" y="28" width="16" height="4.5" rx="2.2" fill="#64748B" />
        </g>
      );

    case 'transform':
      return (
        <g>
          <rect x="-36" y="-28" width="72" height="56" rx="12" fill="#FFF1F2" stroke="#BE123C" strokeWidth="2.8" />
          <rect x="-24" y="4" width="10" height="16" rx="2.5" fill="#FDA4AF" />
          <rect x="-10" y="-4" width="10" height="24" rx="2.5" fill="#FB7185" />
          <rect x="4" y="-12" width="10" height="32" rx="2.5" fill="#E11D48" />
          <path d="M-24 -6L-6 -14L18 -24" stroke="#051F40" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M8 -25L19 -24L17 -13" stroke="#051F40" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );

    case 'capstone':
      return (
        <g>
          <path d="M0 -30L36 -12L0 6L-36 -12Z" fill="#1D4ED8" stroke="#051F40" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M-22 -2V16C-10 26 10 26 22 16V-2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 -10V12" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="14" r="4" fill="#F59E0B" />
        </g>
      );

    case 'star':
    default:
      return (
        <g transform="translate(-39, -36) scale(1.4)">
          <path d="M28 4L33 9H40L42 15L48 19L46 26L48 33L42 37L40 43H33L28 48L23 43H16L14 37L8 33L10 26L8 19L14 15L16 9H23L28 4Z" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
          <circle cx="28" cy="26" r="11" fill="#FEF08A" stroke="#D97706" strokeWidth="1.8" />
          <path d="M23 26L26.5 29.5L33.5 22.5" stroke="#B45309" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      );
  }
};
