export const STATUS_OPTIONS = [
  { value: 'SUBMITTED', label: 'Submitted' },
  { value: 'UNDER_REVIEW', label: 'Under review' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'RESOLVED', label: 'Resolved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'ESCALATED', label: 'Escalated' },
];

export const formatShortDate = (date = new Date()) => {
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};

export const formatFileSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const getChipClass = (departmentCode) => {
  const map = {
    water: 'chip-water',
    roads: 'chip-roads',
    elec: 'chip-elec',
    san: 'chip-san',
    light: 'chip-light',
  };
  return `chip ${map[departmentCode] || ''}`.trim();
};

export const isComplaintOverdue = (complaint, department) => {
  if (!complaint || complaint.status === 'RESOLVED' || complaint.status === 'REJECTED') {
    return false;
  }
  const sla = department?.slaDays ?? 7;
  return complaint.daysOpen > sla;
};
