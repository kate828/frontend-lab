import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="card border border-base-300 bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center">
        <span className="badge badge-error badge-outline">Помилка 404</span>
        <h1 className="text-2xl font-bold">Сторінку не знайдено</h1>
        <p className="text-base-content/70">
          Ви перейшли за неіснуючою адресою в межах застосунку.
        </p>
        <Link to="/" className="btn btn-primary">
          Повернутися на головну сторінку
        </Link>
      </div>
    </section>
  );
}