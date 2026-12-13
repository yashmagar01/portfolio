import { caseStudies, isCaseStudyPublic } from './freelancing';
import { isProjectPublished, projects } from './projects';

export const publishedCaseStudies = caseStudies.filter(isCaseStudyPublic);

const publishedCaseStudySlugs = new Set(publishedCaseStudies.map((study) => study.slug));

export const publishedProjects = projects.filter((project) =>
  isProjectPublished(project, publishedCaseStudySlugs)
);
