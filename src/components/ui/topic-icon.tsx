import {
  BarChart3,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheckBig,
  ClipboardCheck,
  FileText,
  Globe2,
  Handshake,
  Landmark,
  Leaf,
  Megaphone,
  Network,
  Recycle,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';

function resolveIconName(label: string) {
  const value = label.toLocaleLowerCase('uk');

  if (value.includes('esg') || value.includes('стал')) return 'leaf';
  if (value.includes('epr') || value.includes('відповідальн')) return 'recycle';
  if (value.includes('закон') || value.includes('регулятор')) return 'scale';
  if (value.includes('європ') || value.includes('інтеграц')) return 'globe';
  if (value.includes('аналіт') || value.includes('дослідж')) return 'chart';
  if (value.includes('документ') || value.includes('шаблон')) return 'file';
  if (value.includes('поді') || value.includes('програм')) return 'calendar';
  if (value.includes('партнер') || value.includes('діалог')) return 'handshake';
  if (value.includes('правлін') || value.includes('збор')) return 'landmark';
  if (value.includes('секретар') || value.includes('команд')) return 'building';
  if (value.includes('груп') || value.includes('учас')) return 'users';
  if (value.includes('ринок') || value.includes('цифр')) return 'bars';
  if (value.includes('позиці') || value.includes('представниц')) return 'megaphone';
  if (value.includes('стандарт')) return 'shield';
  if (value.includes('структур')) return 'network';
  if (value.includes('етап') || value.includes('заяв')) return 'clipboard';

  return 'check';
}

export function TopicIcon({ label, className = 'size-5' }: { label: string; className?: string }) {
  const props = { 'aria-hidden': true, className, strokeWidth: 2 } as const;

  switch (resolveIconName(label)) {
    case 'recycle':
      return <Recycle {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'globe':
      return <Globe2 {...props} />;
    case 'chart':
      return <ChartNoAxesCombined {...props} />;
    case 'file':
      return <FileText {...props} />;
    case 'calendar':
      return <CalendarDays {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'bars':
      return <BarChart3 {...props} />;
    case 'megaphone':
      return <Megaphone {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'network':
      return <Network {...props} />;
    case 'clipboard':
      return <ClipboardCheck {...props} />;
    default:
      return <CircleCheckBig {...props} />;
  }
}
