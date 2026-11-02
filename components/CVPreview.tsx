'use client';

import React from 'react';
import { CVDocument } from '@/lib/types';
import {
  PDFPage,
  PDFHeader,
  PDFSection,
  PDFExperienceItem,
  PDFEducationItem,
  PDFProjectItem,
  PDFSkillItem,
  PDFCertificationItem,
  PDFLanguageItem,
  PDFCustomSectionItem,
} from './pdf/PDFComponents';
import { FileText } from 'lucide-react';

interface CVPreviewProps {
  cv: CVDocument;
  scale?: number;
}

export function CVPreview({ cv, scale = 1 }: CVPreviewProps) {
  const { toggles, personal, experience, education, projects, skills, certifications, languages, customSections } = cv;

  const hasPersonal = Boolean(personal.fullName || personal.jobTitle || personal.email || personal.phone || personal.links.length > 0);
  const showSummary = toggles.summary && Boolean(personal.summary.trim());
  const showExp = toggles.experience && experience.length > 0;
  const showEdu = toggles.education && education.length > 0;
  const showProj = toggles.projects && projects.length > 0;
  const showSkills = toggles.skills && skills.some((s) => s.items.trim());
  const showCerts = toggles.certifications && certifications.length > 0;
  const showLangs = toggles.languages && languages.length > 0;
  const activeCustomSections = customSections.filter((cs) => cs.enabled && cs.items.length > 0);

  const isCompletelyEmpty =
    !hasPersonal &&
    !showSummary &&
    !showExp &&
    !showEdu &&
    !showProj &&
    !showSkills &&
    !showCerts &&
    !showLangs &&
    activeCustomSections.length === 0;

  // Multi-page split check
  const needsSecondPage =
    (experience.length >= 3) ||
    (experience.length >= 2 && projects.length >= 2) ||
    (experience.length + education.length + projects.length > 5);

  return (
    <div
      id="cv-document-container"
      className="space-y-8 flex flex-col items-center"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      {/* PAGE 1 */}
      <PDFPage pageNumber={1} id="cv-page-1">
        {isCompletelyEmpty ? (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center text-neutral-400 border-2 border-dashed border-neutral-100 rounded-2xl min-h-[900px]">
            <div className="w-12 h-12 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-300 mb-3">
              <FileText className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="text-sm font-medium text-neutral-600 mb-1">
              Your Document is Empty
            </h3>
            <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
              Fill in your details in the editor. Your changes will automatically appear here in real time.
            </p>
          </div>
        ) : (
          <div>
            <PDFHeader cv={cv} />

            {showSummary && (
              <div className="mb-4 text-[11.5px] leading-relaxed text-neutral-700 text-justify">
                <p>{personal.summary}</p>
              </div>
            )}

            {showExp && (
              <PDFSection title="Work Experience">
                {experience.map((exp) => (
                  <PDFExperienceItem key={exp.id} item={exp} />
                ))}
              </PDFSection>
            )}

            {showEdu && (
              <PDFSection title="Education">
                {education.map((edu) => (
                  <PDFEducationItem key={edu.id} item={edu} />
                ))}
              </PDFSection>
            )}

            {!needsSecondPage && (
              <>
                {showProj && (
                  <PDFSection title="Projects">
                    {projects.map((proj) => (
                      <PDFProjectItem key={proj.id} item={proj} />
                    ))}
                  </PDFSection>
                )}

                {showSkills && (
                  <PDFSection title="Skills">
                    {skills
                      .filter((s) => s.items.trim())
                      .map((sk) => (
                        <PDFSkillItem key={sk.id} item={sk} />
                      ))}
                  </PDFSection>
                )}

                {showCerts && (
                  <PDFSection title="Certifications">
                    {certifications.map((c) => (
                      <PDFCertificationItem key={c.id} item={c} />
                    ))}
                  </PDFSection>
                )}

                {showLangs && (
                  <PDFSection title="Languages">
                    <div className="grid grid-cols-2 gap-2">
                      {languages.map((l) => (
                        <PDFLanguageItem key={l.id} item={l} />
                      ))}
                    </div>
                  </PDFSection>
                )}

                {activeCustomSections.map((cs) => (
                  <PDFSection key={cs.id} title={cs.title}>
                    {cs.items.map((item) => (
                      <PDFCustomSectionItem key={item.id} item={item} />
                    ))}
                  </PDFSection>
                ))}
              </>
            )}
          </div>
        )}
      </PDFPage>

      {/* PAGE 2 (If content overflows) */}
      {!isCompletelyEmpty && needsSecondPage && (
        <PDFPage pageNumber={2} id="cv-page-2">
          <div>
            {showProj && (
              <PDFSection title="Projects">
                {projects.map((proj) => (
                  <PDFProjectItem key={proj.id} item={proj} />
                ))}
              </PDFSection>
            )}

            {showSkills && (
              <PDFSection title="Skills">
                {skills
                  .filter((s) => s.items.trim())
                  .map((sk) => (
                    <PDFSkillItem key={sk.id} item={sk} />
                  ))}
              </PDFSection>
            )}

            {showCerts && (
              <PDFSection title="Certifications">
                {certifications.map((c) => (
                  <PDFCertificationItem key={c.id} item={c} />
                ))}
              </PDFSection>
            )}

            {showLangs && (
              <PDFSection title="Languages">
                <div className="grid grid-cols-2 gap-2">
                  {languages.map((l) => (
                    <PDFLanguageItem key={l.id} item={l} />
                  ))}
                </div>
              </PDFSection>
            )}

            {activeCustomSections.map((cs) => (
              <PDFSection key={cs.id} title={cs.title}>
                {cs.items.map((item) => (
                  <PDFCustomSectionItem key={item.id} item={item} />
                ))}
              </PDFSection>
            ))}
          </div>
        </PDFPage>
      )}
    </div>
  );
}
