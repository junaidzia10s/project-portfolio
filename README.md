# Junaid Zia — Editorial project portfolio

Static GitHub Pages package, with nine individual project pages, six honours, responsive navigation, category filtering, and direct email/WhatsApp links. No external dependencies or contact form.

## Publish
Extract this ZIP, upload its contents to the root of the existing GitHub Pages repository, and commit. Preserve the Pages configuration and any CNAME file. Replace matching files; remove obsolete result-plot assets from earlier versions if desired (old commits may still contain them). Open index.html locally to browse the multipage site. The separate standalone HTML preview is for review only; use this ZIP for hosting.

## Edit
Open editor.html to update profile, palette, and basic project fields; export site-data.js and commit it. The Advanced JSON area contains each project’s sections, role, hero and imagery, and the awards. Basic fields update the first, second and final chapters; use the JSON editor to change all section titles, captions, and remaining paragraphs. The editor does not publish automatically. For a new image, add a WebP under assets/ and refer to its filename without the extension. The CV is now included at `assets/JunaidZia_ResearchCV.pdf`. The homepage includes a scrollable three-page preview and Open PDF / Download CV controls. To replace the CV later, update the PDF and regenerate the three `cv-page-*.webp` previews, adjusting the page count as needed.

## Editorial and publication checks
The project text is contribution-focused and based on supplied materials and owner clarifications. The three Taiwan UAV/Edge AI projects are labelled Taiwan Integrated Command and Control Center; Lambda Sweep is labelled National Chung Cheng University. Awards use the supplied issuer names and years; verify those against certificates. The earlier autonomous-flight-control report credits Ayush Kumar, so the project page identifies that source and avoids claiming authorship of its specific modules. The SkyEagle page uses technical leadership rather than formal team-captain status. Confirm permission for collaborative illustrations, report-derived figures and identifiable group photos before public release. The MoS₂ page uses the provided schematic and methodology figures, without separate COMSOL results plots; the presentation photograph is retained. The Edge AI page identifies the report’s CPU execution and projected FP32 reference; it makes no claim of measured flight-endurance gains. Public contact details are the owner-supplied email and WhatsApp. No private academic records or full project reports are included.

Testing: browser-rendered standalone preview checked on desktop and mobile for all nine case studies, images, filters, navigation, contact destinations and layout overflow. Direct file navigation in the test environment was restricted; GitHub deployment was not performed.

## Final update
All nine project index rows now have thumbnails. The original PDF is included unmodified. Confirm that the PDF’s reference contact details and metadata are intended for public release.

## Motion update
The optional `motion.css` and `motion.js` add one-time scroll reveals, photographic parallax, active navigation, reading progress, filter transitions, a CV page indicator, and a back-to-top control. The original layout, palette, data, and assets are unchanged. Motion respects the system reduced-motion setting; scrolling remains native. Both files must be published alongside the existing files.
