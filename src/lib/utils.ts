import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(date: string | Date) {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getStatusColor(status: string) {
  const colors = {
    BOOKED: 'bg-blue-100 text-blue-800',
    SAMPLE_COLLECTED: 'bg-yellow-100 text-yellow-800',
    IN_PROCESS: 'bg-orange-100 text-orange-800',
    REPORT_READY: 'bg-green-100 text-green-800',
    DELIVERED: 'bg-gray-100 text-gray-800',
    ACTIVE: 'bg-green-100 text-green-800',
    INACTIVE: 'bg-red-100 text-red-800',
  };
  
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
}

export function getRoleDisplayName(role: string) {
  const roleNames = {
    LAB_ADMIN: 'Lab Admin',
    LAB_STAFF: 'Lab Staff',
    LAB_BOY: 'Lab Boy',
    HOSPITAL_USER: 'Hospital User',
    PATIENT: 'Patient',
  };
  
  return roleNames[role as keyof typeof roleNames] || role;
}
