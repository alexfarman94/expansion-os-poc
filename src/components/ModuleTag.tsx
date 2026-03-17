import { ModuleName } from '@/types';

const COLOR_MAP: Record<ModuleName, string> = {
  'Core':               'bg-gray-100 text-gray-700 border-gray-300',
  'US Payroll':         'bg-blue-50 text-blue-700 border-blue-200',
  'UK Payroll':         'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Compensation':       'bg-purple-50 text-purple-700 border-purple-200',
  'ATS':                'bg-teal-50 text-teal-700 border-teal-200',
  'Talent':             'bg-orange-50 text-orange-700 border-orange-200',
  'Workforce Planning': 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

interface Props {
  module: ModuleName;
  highlight?: boolean;
}

export default function ModuleTag({ module, highlight = false }: Props) {
  const base = COLOR_MAP[module];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${base} ${
        highlight ? 'ring-2 ring-offset-1 ring-sf-blue' : ''
      }`}
    >
      {module}
    </span>
  );
}
