# VexCore public site

The homepage is a directory for two MikroTik RouterOS tools. Help a visitor tell which tool matches their job, then give them a working project or source link.

## Direction

- Put VexView first because its running interface can be shown. Use the captured dashboard from the bundled demo export as the primary visual. Keep the screenshot intact and caption it accurately.
- Describe VexLog in text. The repository has no product screenshot, so do not draw a stand-in dashboard or invent activity data.
- State what each tool reads or receives, and where the data goes. Avoid slogan copy and claims that are not supported by the repositories.
- Keep the inquiry form because `/inquiries` stores submissions for the site dashboard.

## Visual system

- Use a cool near-white canvas (`#f7f8fb`), ink (`#191b2a`), slate text (`#4c5265`), and rules (`#d9dce6`).
- Use the VexView interface violet (`#5548e8`) for focus and a small number of links. Let the product screenshot carry most of the color.
- Use the existing system sans stack. Do not add a display font to make the page look technical.
- Let text and the real interface set the hierarchy. Use open space and simple rules; avoid decorative diagrams, fake app chrome, repeated cards, status badges, and ornamental icons.
- Keep visible focus indicators and preserve reduced-motion behavior.

## Page structure

- A compact header links directly to VexView, VexLog, contact, and GitHub.
- A plain heading introduces the page as RouterOS tools.
- VexView has a short explanation, an unaltered app capture, concise verified details, and source/project links.
- VexLog follows with its verified syslog and audit behavior plus source/project links.
- Keep the active, labeled inquiry form at the end.

## Responsive behavior

- Keep headings and links in the reading order on narrow screens.
- Scale the product capture to the available width without cropping its interface.
- Let contact fields stack on small screens and keep all controls at least 44px tall.
- Allow text to wrap at 320px and at 200% zoom. Do not hide overflow to mask layout issues.
