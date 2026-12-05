import PropTypes from 'prop-types';

const LIGHT_STYLES = {
  red: {
    label: 'Червоний',
    active: 'bg-red-500 border-red-200 shadow-lg shadow-red-500/50 scale-105',
    inactive: 'bg-red-950/40 border-neutral-700 opacity-45',
  },
  yellow: {
    label: 'Жовтий',
    active: 'bg-yellow-400 border-yellow-100 shadow-lg shadow-yellow-400/50 scale-105',
    inactive: 'bg-yellow-950/40 border-neutral-700 opacity-45',
  },
  green: {
    label: 'Зелений',
    active: 'bg-green-500 border-green-200 shadow-lg shadow-green-500/50 scale-105',
    inactive: 'bg-green-950/40 border-neutral-700 opacity-45',
  },
};

export default function Light({ color, isActive, onClick, disabled }) {
  const config = LIGHT_STYLES[color];

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isActive}
      onClick={() => onClick(color)}
      className="flex flex-col items-center gap-2 rounded-2xl p-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed"
    >
      <span
        aria-hidden="true"
        className={`size-16 rounded-full border-2 transition-all duration-300 ${
          isActive ? config.active : config.inactive
        }`}
      />
      <span className="text-sm font-medium text-neutral-content">{config.label}</span>
      <span
        className={`badge badge-sm ${
          isActive ? 'badge-neutral font-semibold' : 'badge-ghost opacity-60'
        }`}
      >
        {isActive ? 'Активний' : 'Вимкнено'}
      </span>
    </button>
  );
}

Light.propTypes = {
  color: PropTypes.oneOf(['red', 'yellow', 'green']).isRequired,
  isActive: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
};