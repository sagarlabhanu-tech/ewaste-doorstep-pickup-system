# EcoRecycle — Doorstep E-Waste Pickup Booking & Recycling System

A responsive, client-side web application for scheduling doorstep electronic waste pickups, calculating category-based eco-reward points, managing household collection receipts, and educating users on heavy-metal landfill hazards.

## Core Features

1. **E-Waste Item Selector & Live Points Calculator** (`Book Pickup`): Quantity steppers and category filters across 8 device classes (Old Smartphones, Laptops & Tablets, Keyboards & Mice, Power Banks & Batteries, Cables & Chargers, Monitors & Screens, Printers & Scanners, Earphones & Headphones) with live toxin weight (kg) and reward point preview.
2. **Doorstep Pickup Booking Form**: Validates Customer Name, 10-digit Contact Number, Email (optional), Street Address & Landmark, Future Pickup Date, Time Window, and Handling Notes, generating an itemized printable receipt persisted in `localStorage`.
3. **Pickup Status Management** (`My Pickups`): Search by reference ID, customer, address, or gadget name; filter by Scheduled, Picked Up, or Cancelled; mark scheduled collections completed or cancel with accessible modal confirmation.
4. **Eco-Reward Tiers & Ledger** (`Eco Rewards`): Ring gauge progress, category points breakdown table, milestone tiers, and chronological rewards history.
5. **Hazardous E-Waste Education Accordion** (`Hazard Guide`): Expandable keyboard-accessible accordion explaining Lead (`Pb`), Mercury (`Hg`), Cadmium (`Cd`), Lithium-Ion thermal runaway, Brominated Flame Retardants, and PVC cabling risks alongside Do's and Don'ts.

## Tech Stack

- Semantic HTML5, modular CSS3 (light & dark themes with WCAG AA contrast and `prefers-reduced-motion` support), and vanilla ES6 JavaScript (`localStorage` persistence; zero backend dependencies).
