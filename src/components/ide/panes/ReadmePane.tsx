import { EditorialFrontPage } from './EditorialFrontPage';
import { PersonalHero } from './PersonalHero';

export function ReadmePane() {
  return (
    <>
      <div className="w-full">
        <PersonalHero />
      </div>
      <EditorialFrontPage />
    </>
  );
}
