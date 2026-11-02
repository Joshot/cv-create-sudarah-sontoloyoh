import {
  CVDocument,
  ExperienceItem,
  EducationItem,
  ProjectItem,
  SkillCategory,
  CertificationItem,
  LanguageItem,
  CustomSection,
} from './types';

export interface CVContentBlock {
  id: string;
  type:
    | 'header'
    | 'summary'
    | 'experience_header'
    | 'experience_item'
    | 'education_header'
    | 'education_item'
    | 'project_header'
    | 'project_item'
    | 'skills'
    | 'certifications'
    | 'languages'
    | 'custom_section_header'
    | 'custom_section_item';
  estimatedHeight: number; // approximate height in pixels on A4 page
  data?: any;
}

export interface PaginatedPage {
  pageNumber: number;
  blocks: CVContentBlock[];
}

/**
 * Calculates estimated heights for each content piece to paginate without clipping.
 * Target A4 content height: ~960px printable area per page (allowing for margins & page footer).
 */
export function paginateCV(cv: CVDocument): PaginatedPage[] {
  const { toggles, personal, experience, education, projects, skills, certifications, languages, customSections } = cv;

  const blocks: CVContentBlock[] = [];

  // 1. Header Block
  let headerHeight = 110;
  if (personal.jobTitle) headerHeight += 20;
  if (personal.links.length > 0) headerHeight += 22;
  blocks.push({
    id: 'block-header',
    type: 'header',
    estimatedHeight: headerHeight,
  });

  // 2. Summary Block
  if (toggles.summary && personal.summary.trim()) {
    const summaryLines = Math.ceil(personal.summary.length / 85);
    const summaryHeight = 40 + summaryLines * 16;
    blocks.push({
      id: 'block-summary',
      type: 'summary',
      estimatedHeight: summaryHeight,
      data: personal.summary,
    });
  }

  // 3. Work Experience Blocks
  if (toggles.experience && experience.length > 0) {
    blocks.push({
      id: 'block-exp-header',
      type: 'experience_header',
      estimatedHeight: 34,
    });

    experience.forEach((exp, idx) => {
      let itemHeight = 46;
      if (exp.responsibilities && exp.responsibilities.length > 0) {
        exp.responsibilities.forEach((resp) => {
          const lines = Math.ceil((resp.length || 1) / 75);
          itemHeight += lines * 15 + 4;
        });
      }
      blocks.push({
        id: `block-exp-item-${exp.id || idx}`,
        type: 'experience_item',
        estimatedHeight: itemHeight,
        data: exp,
      });
    });
  }

  // 4. Education Blocks
  if (toggles.education && education.length > 0) {
    blocks.push({
      id: 'block-edu-header',
      type: 'education_header',
      estimatedHeight: 34,
    });

    education.forEach((edu, idx) => {
      let itemHeight = 44;
      if (edu.description) {
        const lines = Math.ceil(edu.description.length / 75);
        itemHeight += lines * 14 + 4;
      }
      blocks.push({
        id: `block-edu-item-${edu.id || idx}`,
        type: 'education_item',
        estimatedHeight: itemHeight,
        data: edu,
      });
    });
  }

  // 5. Projects Blocks
  if (toggles.projects && projects.length > 0) {
    blocks.push({
      id: 'block-proj-header',
      type: 'project_header',
      estimatedHeight: 34,
    });

    projects.forEach((proj, idx) => {
      let itemHeight = 48;
      if (proj.description) {
        const lines = Math.ceil(proj.description.length / 75);
        itemHeight += lines * 14 + 4;
      }
      if (proj.technologies) {
        itemHeight += 18;
      }
      if (proj.highlights && proj.highlights.length > 0) {
        proj.highlights.forEach((h) => {
          const lines = Math.ceil((h.length || 1) / 75);
          itemHeight += lines * 14 + 3;
        });
      }
      blocks.push({
        id: `block-proj-item-${proj.id || idx}`,
        type: 'project_item',
        estimatedHeight: itemHeight,
        data: proj,
      });
    });
  }

  // 6. Skills
  const activeSkills = skills.filter((s) => s.items.trim());
  if (toggles.skills && activeSkills.length > 0) {
    const skillsHeight = 34 + activeSkills.length * 20;
    blocks.push({
      id: 'block-skills',
      type: 'skills',
      estimatedHeight: skillsHeight,
      data: activeSkills,
    });
  }

  // 7. Certifications
  if (toggles.certifications && certifications.length > 0) {
    const certsHeight = 34 + certifications.length * 24;
    blocks.push({
      id: 'block-certifications',
      type: 'certifications',
      estimatedHeight: certsHeight,
      data: certifications,
    });
  }

  // 8. Languages
  if (toggles.languages && languages.length > 0) {
    const rows = Math.ceil(languages.length / 2);
    const langsHeight = 34 + rows * 22;
    blocks.push({
      id: 'block-languages',
      type: 'languages',
      estimatedHeight: langsHeight,
      data: languages,
    });
  }

  // 9. Custom Sections
  const activeCustom = customSections.filter((cs) => cs.enabled && cs.items.length > 0);
  activeCustom.forEach((cs) => {
    blocks.push({
      id: `block-custom-header-${cs.id}`,
      type: 'custom_section_header',
      estimatedHeight: 34,
      data: cs.title,
    });

    cs.items.forEach((item, idx) => {
      let itemHeight = 40;
      if (item.description) {
        itemHeight += Math.ceil(item.description.length / 75) * 14;
      }
      if (item.bullets && item.bullets.length > 0) {
        item.bullets.forEach((b) => {
          itemHeight += Math.ceil(b.length / 75) * 14 + 3;
        });
      }
      blocks.push({
        id: `block-custom-item-${cs.id}-${item.id || idx}`,
        type: 'custom_section_item',
        estimatedHeight: itemHeight,
        data: item,
      });
    });
  });

  // Distribute blocks into A4 pages (~960px budget per page)
  const MAX_PAGE_HEIGHT = 960;
  const pages: PaginatedPage[] = [];
  let currentPageBlocks: CVContentBlock[] = [];
  let currentHeight = 0;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];

    // If an orphan section header would be at the bottom of the page, push it to next page
    const isSectionHeader =
      block.type === 'experience_header' ||
      block.type === 'education_header' ||
      block.type === 'project_header' ||
      block.type === 'custom_section_header';

    const nextBlockHeight = blocks[i + 1]?.estimatedHeight || 0;
    const headerPlusFirstItemHeight = isSectionHeader ? block.estimatedHeight + nextBlockHeight : block.estimatedHeight;

    if (currentPageBlocks.length > 0 && currentHeight + headerPlusFirstItemHeight > MAX_PAGE_HEIGHT) {
      pages.push({
        pageNumber: pages.length + 1,
        blocks: currentPageBlocks,
      });
      currentPageBlocks = [block];
      currentHeight = block.estimatedHeight;
    } else {
      currentPageBlocks.push(block);
      currentHeight += block.estimatedHeight;
    }
  }

  if (currentPageBlocks.length > 0) {
    pages.push({
      pageNumber: pages.length + 1,
      blocks: currentPageBlocks,
    });
  }

  // Ensure at least 1 page exists
  if (pages.length === 0) {
    pages.push({
      pageNumber: 1,
      blocks: [
        {
          id: 'block-header-empty',
          type: 'header',
          estimatedHeight: 100,
        },
      ],
    });
  }

  return pages;
}
