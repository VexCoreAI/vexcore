# VexCoreAI public site

## Platform

Laravel for Rust, Inertia, React, TypeScript, and Tailwind.

## Users

MikroTik and RouterOS operators evaluating tools for configuration inspection, syslog monitoring, and change auditing.

## Product purpose

Show what VexView and VexLog do, link each project to its details and source, and let visitors send a technical inquiry.

## Projects

- **VexView** reads `.rsc` and `.txt` RouterOS exports. It parses the file in the browser and presents an overview, interfaces, IP and service configuration, firewall, VPN, QoS, and system sections. Its source repository is CoreView.
- **VexLog** receives MikroTik RouterOS syslog over UDP or TCP, records login sessions and configuration changes, shows change diffs and impact details, and can forward alerts through WAHA, Zabbix Trapper, or an ASA Gateway webhook.

## Content constraints

- Keep project copy tied to the source repositories and current behavior.
- Do not describe VexView as a live neighbor mapper or telemetry service.
- Do not present either project as a live public app unless a verified deployment URL is available.
- Do not add invented customers, performance figures, uptime claims, or activity.
- Keep product details and source links backed by the product catalog.
- Keep the inquiry form connected to the existing `/inquiries` route.
