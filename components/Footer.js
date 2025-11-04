export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center">
          <p className="text-sm">© {new Date().getFullYear()} DevsBro. Todos os direitos reservados.</p>
          <div className="space-x-4 text-sm">
            <a href="#" className="hover:underline">Privacidade</a>
            <a href="#" className="hover:underline">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  )
}