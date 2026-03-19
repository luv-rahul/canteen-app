import { useNavigate } from 'react-router-dom';
import type { Student } from '../../types';

interface Props { student: Student; }

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

const avatarColors = [
  'bg-orange-500/20 text-orange-400',
  'bg-blue-500/20 text-blue-400',
  'bg-green-500/20 text-green-400',
  'bg-purple-500/20 text-purple-400',
  'bg-pink-500/20 text-pink-400',
];

function getAvatarColor(name: string) {
  const sum = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return avatarColors[sum % avatarColors.length];
}

export default function StudentListItem({ student }: Props) {
  const navigate = useNavigate();
  const colorClass = getAvatarColor(student.name);

  return (
    <div
      className="card-hover flex items-center gap-4 cursor-pointer animate-slide-up"
      onClick={() => navigate(`/students/${student._id}`)}
    >
      {/* Avatar */}
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${colorClass}`}>
        {getInitials(student.name)}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-dark-50 truncate">{student.name}</p>
        <p className="text-dark-300 text-xs font-mono mt-0.5">{student.referralCode}</p>
      </div>

      {/* Spend */}
      <div className="text-right shrink-0">
        <p className="font-mono font-semibold text-orange-400 text-sm">₹{student.totalSpent}</p>
        <p className="text-dark-300 text-xs">total spent</p>
      </div>

      {/* Arrow */}
      <span className="text-dark-400 group-hover:text-dark-200 transition-colors text-sm ml-1">›</span>
    </div>
  );
}
