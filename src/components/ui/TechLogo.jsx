import {
  Activity,
  Boxes,
  Cctv,
  CheckSquare,
  Cpu,
  Database,
  FileCode2,
  FolderKanban,
  HardDrive,
  Headset,
  Layers,
  MemoryStick,
  Monitor,
  MonitorCog,
  Network,
  Server,
  ShieldCheck,
  Table,
  Workflow,
  Wrench
} from 'lucide-react';
import {
  siBootstrap,
  siCss,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siPhp,
  siPython,
  siReact,
  siXampp
} from 'simple-icons';
import { useTheme } from '../../context/useTheme';

function SimpleBrandSvg({ icon, size = 32, fill }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill || `#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

export function TechLogo({ name }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  switch (name) {
    case 'HTML':
      return <SimpleBrandSvg icon={siHtml5} size={32} />;

    case 'CSS':
      return <SimpleBrandSvg icon={siCss} size={32} fill={isDark ? '#A78BFA' : `#${siCss.hex}`} />;

    case 'JavaScript':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="0.5" y="0.5" width="23" height="23" rx="3" fill="#0F172A" />
          <path d={siJavascript.path} fill={`#${siJavascript.hex}`} />
        </svg>
      );

    case 'PHP':
      return (
        <SimpleBrandSvg
          icon={siPhp}
          size={36}
          fill={isDark ? '#A5B4FC' : `#${siPhp.hex}`}
        />
      );

    case 'Laravel':
      return <SimpleBrandSvg icon={siLaravel} size={32} />;

    case 'React':
      return (
        <SimpleBrandSvg
          icon={siReact}
          size={34}
          fill={isDark ? `#${siReact.hex}` : '#087EA4'}
        />
      );

    case 'Python':
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={siPython.path}
            fill={isDark ? '#60A5FA' : `#${siPython.hex}`}
          />
        </svg>
      );

    case 'Bootstrap':
      return (
        <SimpleBrandSvg
          icon={siBootstrap}
          size={32}
          fill={isDark ? '#A78BFA' : `#${siBootstrap.hex}`}
        />
      );

    case 'MySQL':
      return (
        <SimpleBrandSvg
          icon={siMysql}
          size={36}
          fill={isDark ? '#60A5FA' : `#${siMysql.hex}`}
        />
      );

    case 'Git':
      return <SimpleBrandSvg icon={siGit} size={32} />;

    case 'GitHub':
      return (
        <SimpleBrandSvg
          icon={siGithub}
          size={32}
          fill={isDark ? '#F1F5F9' : `#${siGithub.hex}`}
        />
      );

    case 'XAMPP':
      return <SimpleBrandSvg icon={siXampp} size={32} />;

    case 'Figma':
      return (
        <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
          <path d="M23 11h9v14h-9a7 7 0 0 1 0-14Z" fill="#F24E1E" />
          <path d="M32 11h9a7 7 0 0 1 0 14h-9V11Z" fill="#FF7262" />
          <path d="M32 25h9a7 7 0 1 1 0 14h-9V25Z" fill="#1ABCFE" />
          <path d="M23 25h9v14h-9a7 7 0 0 1 0-14Z" fill="#A259FF" />
          <path d="M23 39h9v7a7 7 0 1 1-9-7Z" fill="#0ACF83" />
        </svg>
      );

    case 'Visual Studio Code':
      return (
        <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
          <path
            d="M46 11 22 33.5 14 27l-4 2.5L18.5 36 10 42.5l4 2.5 8-6.5L46 53l8-4V15l-8-4Zm0 10.5v21L31.5 32 46 21.5Z"
            fill="#007ACC"
          />
        </svg>
      );

    case 'Windows Installation':
      return (
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path fill="#0078D4" d="M2 3.5 11 2.2v9.1H2V3.5Zm10-1.4L22 0.7v10.6H12V2.1ZM2 12.6h9v9.2L2 20.5v-7.9Zm10 0h10v10.7l-10-1.4v-9.3Z" />
        </svg>
      );

    case 'Microsoft Office':
      return (
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path
            fill="#EA3E23"
            d="M15.4 2 4 6.2v11.6l3.8 1.2V7.9l7.6-2.2v13.6l-11.4-1.5L15.4 22 20 20.5V3.5L15.4 2Z"
          />
        </svg>
      );

    case 'SQL':
      return <Table size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;
    case 'Database Design':
      return <Database size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'CRUD':
      return <Layers size={28} color={isDark ? '#60A5FA' : '#1D4ED8'} strokeWidth={2.1} />;
    case 'Database Management':
      return <Server size={28} color={isDark ? '#2DD4BF' : '#0F766E'} strokeWidth={2.1} />;

    case 'IT Support':
      return <Headset size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'Troubleshooting Hardware & Software':
    case 'Hardware Troubleshooting':
      return <Wrench size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'RAM Replacement/Upgrade':
      return <MemoryStick size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;
    case 'Computer Imaging':
      return <HardDrive size={28} color={isDark ? '#818CF8' : '#1D4ED8'} strokeWidth={2.1} />;
    case 'Computer Staging':
      return <Cpu size={28} color={isDark ? '#818CF8' : '#4F46E5'} strokeWidth={2.1} />;
    case 'PC Setup & Configuration':
      return <MonitorCog size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;

    case 'CCTV Configuration':
      return <Cctv size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;
    case 'NVR Configuration':
      return <Server size={28} color={isDark ? '#60A5FA' : '#1D4ED8'} strokeWidth={2.1} />;
    case 'HDD Installation':
      return <HardDrive size={28} color={isDark ? '#2DD4BF' : '#0F766E'} strokeWidth={2.1} />;
    case 'CCTV Storage Configuration':
      return <Database size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'Basic Networking':
      return <Network size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;

    case 'Ivanti':
      return <ShieldCheck size={28} color={isDark ? '#F87171' : '#DC2626'} strokeWidth={2.1} />;
    case 'PC & Monitor Inventory':
      return <Monitor size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'IT Asset Management':
      return <Boxes size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;

    case 'System Analysis':
      return <Activity size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
    case 'UML':
      return <Workflow size={28} color={isDark ? '#818CF8' : '#4F46E5'} strokeWidth={2.1} />;
    case 'ERD':
      return <FolderKanban size={28} color={isDark ? '#38BDF8' : '#0284C7'} strokeWidth={2.1} />;
    case 'DFD':
      return <Layers size={28} color={isDark ? '#2DD4BF' : '#0F766E'} strokeWidth={2.1} />;
    case 'Software Testing':
      return <CheckSquare size={28} color={isDark ? '#34D399' : '#059669'} strokeWidth={2.1} />;

    default:
      return <FileCode2 size={28} color={isDark ? '#60A5FA' : '#2563EB'} strokeWidth={2.1} />;
  }
}
