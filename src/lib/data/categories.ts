export type CategoryDTO = {
  id: string;
  slug: string;
  name: string;
  icon: string;
};

export const CATEGORIES: CategoryDTO[] = [
  {
    "id": "6a69e58384de4833fa50a719",
    "slug": "switches-sockets",
    "name": "Switches & Sockets",
    "icon": "🔌"
  },
  {
    "id": "6a69e58384de4833fa50a71a",
    "slug": "wiring-accessories",
    "name": "Wiring Accessories",
    "icon": "🧵"
  },
  {
    "id": "6a69e58384de4833fa50a71b",
    "slug": "mcb-distribution",
    "name": "MCB & Distribution",
    "icon": "⚡"
  },
  {
    "id": "6a69e58384de4833fa50a71c",
    "slug": "bells-alarms",
    "name": "Bells & Alarms",
    "icon": "🔔"
  }
];
