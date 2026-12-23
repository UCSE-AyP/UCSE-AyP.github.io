import rawSchedule from './cronograma-2027-scraped.json';

export interface RawClassItem {
  fecha: string;
  tema: string;
  urlClase: string | null;
  teoria: string;
  actividad: string;
  subtemas: string[];
}

export type ScheduleFilter =
  | 'all'
  | 'mod-1'
  | 'mod-2'
  | 'mod-3'
  | 'mod-4'
  | 'exam'
  | 'simulacro'
  | 'holiday';

export interface ScheduleEntry extends RawClassItem {
  dayName: string;
  modKey: 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4';
  category: 'mod-1' | 'mod-2' | 'mod-3' | 'mod-4' | 'exam' | 'simulacro' | 'holiday';
  badgeClass: string;
  tagText: string;
  tpBadge: string | null;
  isSimulacro: boolean;
  searchBlob: string;
}

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function classifyEntry(item: RawClassItem): ScheduleEntry {
  const [dd, mm] = item.fecha.split('/').map(Number);
  const dateObj = new Date(2027, mm - 1, dd);
  const dayName = DAYS_ES[dateObj.getDay()];
  const lower = item.tema.toLowerCase();

  const isHoliday =
    lower.includes('jueves santo') ||
    lower.includes('revolución de mayo') ||
    lower.includes('mesas de exámenes') ||
    lower.includes('receso de invierno') ||
    lower.includes('asueto') ||
    lower.includes('virgen del rosario') ||
    lower.includes('fieles difuntos');

  const isReviewClass = lower.includes('devolución') || lower.includes('revisión');

  const isExam =
    !isReviewClass &&
    (lower.includes('parcial') ||
      lower.includes('recuperatorio') ||
      lower.includes('simulacro') ||
      lower.includes('coloquio'));

  const monthDay = mm * 100 + dd;
  let modKey: ScheduleEntry['modKey'] = 'mod-1';
  let modLabel = 'Módulo 1 · PSeInt';
  if (monthDay >= 504 && monthDay <= 701) {
    modKey = 'mod-2';
    modLabel = 'Módulo 2 · PSeInt';
  } else if (monthDay >= 803 && monthDay <= 928) {
    modKey = 'mod-3';
    modLabel = 'Módulo 3 · C++';
  } else if (monthDay >= 930) {
    modKey = 'mod-4';
    modLabel = 'Módulo 4 · C++';
  }

  let badgeClass = `badge-${modKey}`;
  let category: ScheduleEntry['category'] = modKey;
  let tagText = modLabel;

  if (isExam) {
    if (lower.includes('simulacro')) {
      badgeClass = 'badge-sprint';
      category = 'simulacro';
      tagText = 'Simulacro';
    } else {
      badgeClass = 'badge-exam';
      category = 'exam';
      tagText = lower.includes('recuperatorio') ? 'Recuperatorio' : 'Parcial';
    }
  } else if (isHoliday) {
    badgeClass = 'badge-holiday';
    category = 'holiday';
    if (lower.includes('mesas de exámenes')) {
      tagText = 'Mesas de Julio (05/07–17/07)';
    } else if (lower.includes('receso')) {
      tagText = 'Receso Invernal (19/07–31/07)';
    } else if (lower.includes('asueto')) {
      tagText = 'Asueto Académico';
    } else {
      tagText = 'Feriado';
    }
  }

  const tpMatch = `${item.tema} ${item.actividad}`.match(/Trabajo Práctico\s+(\d+)|TP\s*(\d+)/i);
  const tpBadge = tpMatch ? `TP ${String(tpMatch[1] || tpMatch[2]).padStart(2, '0')}` : null;

  return {
    ...item,
    dayName,
    modKey,
    category,
    badgeClass,
    tagText,
    tpBadge,
    isSimulacro: lower.includes('simulacro'),
    searchBlob: [item.fecha, item.tema, item.teoria, item.actividad, ...(item.subtemas || [])].join(' ').toLowerCase(),
  };
}

export const SCHEDULE_ITEMS: ScheduleEntry[] = (rawSchedule as RawClassItem[]).map(classifyEntry);

export const SCHEDULE_COUNTS: Record<ScheduleFilter, number> = {
  all: SCHEDULE_ITEMS.length,
  'mod-1': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-1' && r.category !== 'holiday').length,
  'mod-2': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-2' && r.category !== 'holiday').length,
  'mod-3': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-3' && r.category !== 'holiday').length,
  'mod-4': SCHEDULE_ITEMS.filter((r) => r.modKey === 'mod-4' && r.category !== 'holiday').length,
  exam: SCHEDULE_ITEMS.filter((r) => r.category === 'exam').length,
  simulacro: SCHEDULE_ITEMS.filter((r) => r.category === 'simulacro').length,
  holiday: SCHEDULE_ITEMS.filter((r) => r.category === 'holiday').length,
};
