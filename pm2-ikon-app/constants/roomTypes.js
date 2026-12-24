export const ROOM_TYPES = [
  { value: 'kelas', label: 'Kelas', icon: 'chalkboard' },
  { value: 'lab', label: 'Lab', icon: 'flask' },
  { value: 'aula', label: 'Auditorium', icon: 'building' },
];

export const getRoomTypeIcon = (type) =>
  ROOM_TYPES.find((roomType) => roomType.value === type)?.icon ?? 'door-open';

export const getRoomTypeLabel = (type) =>
  ROOM_TYPES.find((roomType) => roomType.value === type)?.label ?? type;
