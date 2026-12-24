'use client'

import { projects } from './projects'

const skills = ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'C++']

const tools = [
  { name: 'ChatGPT', text: 'Барои омӯхтани чизҳои нав' },
  { name: 'Claude Code', text: 'Барои сохтани лоиҳаҳо' },
  { name: 'Gemini', text: 'Барои корҳои майда' },
]

export default function Home() {
  function goTo(id) {
    document.getElementById(id).scrollIntoView()
  }

  function openSite(url) {
    window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="page">
      <div className="nav">
        <div className="logo">Муҳаммадҷон</div>
        <div className="menu">
          <button onClick={() => goTo('works')}>Корҳо</button>
          <button onClick={() => goTo('skills')}>Забонҳо</button>
          <button onClick={() => goTo('about')}>Ман</button>
        </div>
      </div>

      <div className="hero">
        <div>
          <h1>Сайтҳоро дар телефон месозам</h1>
          <p>Ман Муҳаммадҷон. Дар маркази барномасозии <b>SoftClub</b> мехонам.</p>
          <button className="btn" onClick={() => goTo('works')}>Корҳоро дидан</button>
        </div>

        <div className="phones">
          {projects.slice(0, 3).map((project) => (
            <button key={project.id} onClick={() => goTo(project.id)}>
              <img
                src={'/' + project.id + '-phone.webp'}
                width={585}
                height={1266}
                alt={'Сайти ' + project.name + ' дар телефон'}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="block" id="works">
        <h2>Корҳои ман</h2>
        {projects.map((project) => (
          <div className="project" id={project.id} key={project.id}>
            <img
              src={'/' + project.id + '-desktop.webp'}
              width={1440}
              height={900}
              loading="lazy"
              alt={'Саҳифаи асосии ' + project.name + ' дар компютер'}
            />
            <div>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <button className="btn" onClick={() => openSite(project.url)}>
                Кушодани {project.name}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="block" id="skills">
        <h2>Чиро омӯхта истодаам</h2>
        <div className="skills">
          {skills.map((skill) => (
            <div key={skill}>{skill}</div>
          ))}
        </div>

        <h3>Ёрдамчиҳои AI</h3>
        <div className="tools">
          {tools.map((tool) => (
            <div key={tool.name}>
              <b>{tool.name}</b>
              <p>{tool.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about" id="about">
        <h2>Дар SoftClub мехонам</h2>
        <p>Ман дар маркази барномасозии SoftClub таҳсил мекунам ва сайтҳои худамро месозам.</p>
      </div>
    </div>
  )
}
