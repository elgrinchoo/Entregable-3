function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer>
      <p>Series React © {anio}</p>
    </footer>
  )
}

export default Footer
