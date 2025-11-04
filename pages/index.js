import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {/* Hero */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-6xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Soluções em Engenharia e Construção</h1>
              <p className="text-lg mb-6">Protótipo rápido — conteúdo e imagens placeholder para acelerar entrega.</p>
              <div className="space-x-3">
                <a className="inline-block bg-white text-blue-700 px-6 py-3 rounded shadow" href="#contact">Solicitar orçamento</a>
                <a className="inline-block border border-white px-6 py-3 rounded" href="#services">Nossos serviços</a>
              </div>
            </div>
            <div className="flex-1">
              <img src="https://images.unsplash.com/photo-1526403224744-2e2b14f5c5b8?w=1200&q=80" alt="hero" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="services" className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold mb-8">Nossos Serviços</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Projeto</h3>
              <p className="text-sm text-gray-600">Descrição curta do serviço.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Execução</h3>
              <p className="text-sm text-gray-600">Descrição curta do serviço.</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Consultoria</h3>
              <p className="text-sm text-gray-600">Descrição curta do serviço.</p>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contact" className="bg-gray-50 py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl font-semibold mb-6">Fale conosco</h2>
            <form className="grid gap-4">
              <input className="p-3 border rounded" placeholder="Nome" />
              <input className="p-3 border rounded" placeholder="Email" />
              <textarea className="p-3 border rounded" rows="4" placeholder="Mensagem" />
              <div>
                <button className="bg-blue-600 text-white px-6 py-3 rounded">Enviar</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}