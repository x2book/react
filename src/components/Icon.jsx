const paths = {
  check: 'M4 10.5l4 4 8-9',
  lock: 'M5 9h10v8H5zM7 9V6.5a3 3 0 0 1 6 0V9',
  menu: 'M3 5h14M3 10h14M3 15h14',
}

export default function Icon({ name }) {
  return (
    <svg className="rs_icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
