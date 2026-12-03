const paths = {
  tank: 'M12 2 21 5v7c0 5-4 8.500-9 10-5-1.500-9-5-9-10V5z',
  damage: 'M13 1 4 14h6l-1 9 10-14h-7z',
  support: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
}

export default function RoleIcon({ role }) {
  return (
    <svg className="role-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[role]} />
    </svg>
  )
}
