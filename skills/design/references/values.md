# Starting values

For products without their own system. [The specimen](../assets/specimen.html) shows them on real components.

- **Type:** `system-ui`. 13/18 px labels, 12/16 details, 14–16/20–24 reading. Start with regular and medium. Monospace only for code and aligned values.
- **Space:** 4 px in a pair, 8 between icon and label, 12–16 inside a group, 20–24 between groups.
- **Rows:** 28–32 px with a mouse, the platform's touch size on phones.
- **Icons:** centered on the title's first line when rows wrap.

## Dark colors

From [Radix](https://www.radix-ui.com/colors) gray-dark. Avoid white on black in busy tools.

| For | Value |
| --- | --- |
| Page, code | `#111111` |
| Cards | `#191919` |
| Raised, hover, separators | `#222222` |
| Selected, option edges | `#2a2a2a` |
| Button edges | `#313131` |
| Diagram lines | `#484848` |
| Focus ring | `#7b7b7b` |
| Disabled marks, never text | `#6e6e6e` |
| Secondary text | `#b4b4b4` |
| Main text | `#eeeeee` |
| Success, info, warning, error | `#3dd68c`, `#70b8ff`, `#ffca16`, `#ff9592` |

Name colors by what they're for, so selected and success can change apart. Check that it still works without the accent color.
