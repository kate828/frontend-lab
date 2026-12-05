import PropTypes from 'prop-types';

const SIGNAL_LABELS = {
  red: 'Червоний',
  yellow: 'Жовтий',
  green: 'Зелений',
};

export default function StatsBar({
  clicks,
  activeColor,
  savedSignal,
  orientation,
  isAutomatic,
}) {
  const totalClicks = clicks.red + clicks.yellow + clicks.green;
  const orientationText = orientation === 'vertical' ? 'Вертикальна' : 'Горизонтальна';
  const modeText = isAutomatic ? 'Автоматичний' : 'Ручний';

  return (
    <div className="space-y-6">
      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 text-left">
          <h2 className="card-title">Поточний стан системи</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-base-200 bg-base-200/40 p-3">
              <div className="text-xs text-base-content/70">Активний сигнал (пам&apos;ять)</div>
              <div className="mt-1 font-semibold">
                {SIGNAL_LABELS[activeColor] || activeColor}
              </div>
            </div>
            <div className="rounded-xl border border-base-200 bg-base-200/40 p-3">
              <div className="text-xs text-base-content/70">Збережено на сервері</div>
              <div className="mt-1 font-semibold">
                {savedSignal ? SIGNAL_LABELS[savedSignal] || savedSignal : 'не завантажено'}
              </div>
            </div>
            <div className="rounded-xl border border-base-200 bg-base-200/40 p-3">
              <div className="text-xs text-base-content/70">Режим роботи</div>
              <div className="mt-1 font-semibold">{modeText}</div>
            </div>
            <div className="rounded-xl border border-base-200 bg-base-200/40 p-3">
              <div className="text-xs text-base-content/70">Орієнтація</div>
              <div className="mt-1 font-semibold">{orientationText}</div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Лічильники натискань">
        <div className="stats stats-vertical w-full border border-base-300 bg-base-100 shadow-sm lg:stats-horizontal">
          <div className="stat">
            <div className="stat-title">Натискання червоного</div>
            <div className="stat-value text-error">{clicks.red}</div>
            <div className="stat-desc">Ручні перемикання</div>
          </div>

          <div className="stat">
            <div className="stat-title">Натискання жовтого</div>
            <div className="stat-value text-warning">{clicks.yellow}</div>
            <div className="stat-desc">Ручні перемикання</div>
          </div>

          <div className="stat">
            <div className="stat-title">Натискання зеленого</div>
            <div className="stat-value text-success">{clicks.green}</div>
            <div className="stat-desc">Ручні перемикання</div>
          </div>

          <div className="stat bg-base-200/40">
            <div className="stat-title">Всього натискань</div>
            <div className="stat-value">{totalClicks}</div>
            <div className="stat-desc">Сумарно за сесію</div>
          </div>
        </div>
      </section>
    </div>
  );
}

StatsBar.propTypes = {
  clicks: PropTypes.shape({
    red: PropTypes.number.isRequired,
    yellow: PropTypes.number.isRequired,
    green: PropTypes.number.isRequired,
  }).isRequired,
  activeColor: PropTypes.string.isRequired,
  savedSignal: PropTypes.string,
  orientation: PropTypes.string.isRequired,
  isAutomatic: PropTypes.bool.isRequired,
};