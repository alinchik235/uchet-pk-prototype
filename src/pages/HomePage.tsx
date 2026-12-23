import { AppHeader } from '../components/AppHeader';

export function HomePage() {
  return (
    <main className="home-page">
      <section className="home-page__card">
        <AppHeader />
        <p className="home-page__note">
          Прототип приложения для системного администратора вуза. Разделы учёта
          техники появятся на следующих этапах разработки.
        </p>
      </section>
    </main>
  );
}
