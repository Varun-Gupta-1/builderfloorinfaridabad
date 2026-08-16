export const imageAltTemplates = {
  heroVideo: 'Video showing a premium independent builder floor in Faridabad and its modern residential finishes',
  testimonialPhoto: (name: string, project: string, location: string) =>
    `Photo of ${name}, a client who purchased a ${project} in ${location}`,
  sectorBanner: (sector: string) => `Builder floor projects in ${sector}, Faridabad`,
  projectCard: (title: string) => `Image of the ${title} builder floor project in Faridabad`,
  brochureCover: (sector: string) => `Brochure cover for independent builder floors in ${sector}, Faridabad`
};
