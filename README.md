<div align="center">
  <img src="docs/assets/social-widget-banner.svg" alt="Behesht Novin Social Widget" width="100%">
  <h1>Behesht Novin Social Widget</h1>
  <p>A configurable floating contact and social media widget for WordPress.</p>
  <p>
    <img src="https://img.shields.io/badge/Platform-WordPress-21759B?logo=wordpress&logoColor=white" alt="WordPress">
    <img src="https://img.shields.io/badge/Language-PHP-777BB4?logo=php&logoColor=white" alt="PHP">
    <img src="https://img.shields.io/badge/Version-1.0.0-ED1944" alt="Version 1.0.0">
    <img src="https://img.shields.io/badge/License-GPL--2.0--or--later-green" alt="GPL-2.0-or-later">
  </p>
  <a href="#features">Features</a> · <a href="#supported-channels">Channels</a> · <a href="#installation">Installation</a> · <a href="#configuration">Configuration</a>
</div>

---

## Overview

Behesht Novin Social Widget adds a floating contact launcher to a WordPress website. Visitors can open the widget to access communication channels, while administrators manage the appearance and behavior from a Persian-language settings panel.

## Features

- Four-step administration panel with live preview.
- Configurable launcher icon, color, shape and size.
- Individual channel labels, colors and custom icons.
- Click or hover opening, optional initial open state and pulse animation.
- Separate desktop and mobile positioning.
- Device visibility, configurable breakpoint, display delay and page exclusions.
- Delayed greeting bubble and custom CSS.
- WhatsApp message text and multiple custom links.

## Supported channels

| Category | Channels |
| --- | --- |
| Direct contact | Phone, SMS, Email |
| Messaging | WhatsApp, Telegram, Bale, Eitaa, Rubika, Gap |
| Social and video | Instagram, Aparat, YouTube, LinkedIn, X |
| Other | Map location, Custom link |

## Installation

1. Download or clone this repository.
2. Place the plugin files inside `wp-content/plugins/behesht-novin-social-widget/`.
3. Activate the plugin from **Plugins → Installed Plugins** in WordPress.
4. Open **دکمه‌های شناور** in the admin menu.
5. Configure at least one channel with a valid value, then save.

## Configuration

| Area | Options |
| --- | --- |
| Channels | Enable or disable, destination, label, icon, color and WhatsApp message |
| Appearance | Main icon, color, shape, launcher size, item size, spacing and labels |
| Position | Left or right, top or bottom, desktop and mobile offsets |
| Display | Device selection, breakpoint, z-index, delay and excluded page IDs |
| Greeting | Bubble text and delay |
| Custom CSS | Additional styling for the widget |

### Channel values

- Phone and SMS: enter a phone number.
- WhatsApp: enter a number or a full WhatsApp URL; an optional message can be configured.
- Social platforms: enter a username or full URL.
- Email: enter an email address.
- Map and custom links: enter the destination URL.

## Project structure

```text
behesht-novin-social-widget/
├── behesht-novin-social-widget.php
├── assets/
│   ├── admin.css
│   ├── admin.js
│   ├── widget.css
│   └── widget.js
├── docs/
│   └── assets/
│       └── social-widget-banner.svg
└── README.md
```

The main PHP file handles settings, channel definitions, WordPress integration and frontend configuration. The assets provide the administration interface and floating widget presentation and behavior.

## Usage notes

The widget is displayed only when enabled and at least one enabled channel has a usable destination. Use the live preview to adjust the design before saving. Page exclusions accept comma-separated WordPress page IDs.

## License

Licensed under [GPL-2.0-or-later](https://www.gnu.org/licenses/gpl-2.0.html).

---

<div align="center">Built for Behesht Novin · WordPress Plugin</div>
