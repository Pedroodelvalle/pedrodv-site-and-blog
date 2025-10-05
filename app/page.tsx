import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Notas - Pedro Dv
      </h1>
      <p className="mb-4">
        Sou o Pedro Del Valle, empreendedor e desenvolvedor, apaixonado por tecnologia e inovação.
      </p>
      <p className="mb-4">
        Comecei meu primeiro negócio aos 17 anos e, em três anos, chegamos a R$ 1,5M por ano com um time de 12 pessoas. Agora, aos 22, estou saindo do operacional para me dedicar à <a href="https://appconty.com" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"><strong>Conty</strong></a>, fundada em fevereiro de 2025, com a ambição de se tornar a "Uber da Creator Economy".
      </p>
      <p className="mb-4">
        Não tenho diploma nem prêmios. O que me trouxe até aqui foi resolver problemas reais. Para mim, <strong>experiência &gt; títulos e diplomas</strong>.
      </p>
      <p className="mb-4">
        Hoje, estudo IA. À medida que esse futuro se aproxima, acredito que o que segue realmente valioso é a <strong>autenticidade</strong>.
      </p>
      <p className="mb-6">
        É disso que nasce a <a href="https://appconty.com" target="_blank" rel="noopener noreferrer" className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">Conty</a>: permitir que qualquer pessoa ganhe dinheiro indicando o que ama, de forma espontânea, contando a própria história.
      </p>
      

      <h2 className="mt-8 mb-4 text-xl font-semibold tracking-tight">Open Source</h2>
      <p className="mb-4">Alguns projetos abertos:</p>
      <ul className="mb-8 list-none space-y-1">
        <li>
          <a
            href="https://github.com/Conty-App/conty-backend-challenge"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            conty-backend-challenge
          </a>
        </li>
        <li>
          <a
            href="https://github.com/Conty-App/camera-swift"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            camera-swift
          </a>
        </li>
        <li>
          <a
            href="https://github.com/Conty-App/JsonCanvasViewer"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            JsonCanvasViewer
          </a>
        </li>
        <li>
          <a
            href="https://github.com/Conty-App/awesome-ugc-ads-brazil"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            awesome-ugc-ads-brazil
          </a>
        </li>
      </ul>
      <h2 className="mt-10 mb-4 text-xl font-semibold tracking-tight">Artigos</h2>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
