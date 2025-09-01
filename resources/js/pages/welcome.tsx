import { dashboard, login, register } from "@/routes"
import { type SharedData } from "@/types"
import { Head, Link, usePage } from "@inertiajs/react"

export default function Welcome() {
  const { auth } = usePage<SharedData>().props

  return (
    <>
      <Head title="Welcome">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
      </Head>
      <div className="flex flex-col items-center h-dvh text-gray-900">
        <header className="flex justify-between w-5xl h-min p-6">
          <div>
            <h1 className="text-xl font-semibold text-blue-700">SiDOC</h1>
            <p className="text-xs">Sistema de Declaração de Óbitos e Nascidos vivos</p>
          </div>
          <nav className="flex items-center justify-end gap-4">
            {auth.user ? (
              <Link
                href={dashboard()}
                className="rounded-sm border px-5 py-1.5 text-sm text-[#1b1b18] hover:border-[#1915014a] border-[#3E3E3A] transition-all"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href={login()}
                  className="rounded-sm border border-transparent px-5 py-1.5 text-sm text-[#1b1b18] hover:border-[#3E3E3A] transition-all"
                >
                  Entrar
                </Link>
                <Link
                  href={register()}
                  className="rounded-sm border px-5 py-1.5 text-sm text-[#1b1b18] hover:border-[#1915014a] border-[#3E3E3A] transition-all"
                >
                  Registrar
                </Link>
              </>
            )}
          </nav>
        </header>
        <main className="flex flex-col flex-1 w-5xl px-6 items-center justify-center text-center gap-4">
          <p className="text-lg text-gray-700 max-w-2xl">
            Simplifique e organize o registro de óbitos e nascimentos com eficiência, segurança e total transparência. 
            Tenha controle completo das informações essenciais, garantindo confiabilidade e agilidade para sua equipe.
          </p>
        </main>
      </div>
    </>
  )
}
