import { DiJava, DiMsqlServer } from 'react-icons/di'
import { FaAws } from 'react-icons/fa'
import { GrOracle } from 'react-icons/gr'
import {
  SiAndroid, SiApachecordova, SiCss, SiFlutter, SiHtml5, SiJavascript, SiMysql,
  SiNodedotjs, SiSelenium,
  SiPython, SiReact, SiSpring, SiSpringboot, SiKotlin, SiDart, SiBootstrap, SiJquery,
  SiWearos, SiYolo, SiFirebase, SiGithub, SiGradle, SiIntellijidea, SiAndroidstudio, SiEclipseide,
} from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import { skillGroups } from '../data.js'

const icons = {
  java: DiJava,
  csharp: TbBrandCSharp,
  python: SiPython,
  javascript: SiJavascript,
  react: SiReact,
  html5: SiHtml5,
  css: SiCss,
  spring: SiSpring,
  flutter: SiFlutter,
  android: SiAndroid,
  mysql: SiMysql,
  mssql: DiMsqlServer,
  oracle: GrOracle,
  nodejs: SiNodedotjs,
  cordova: SiApachecordova,
  selenium: SiSelenium,
  springboot: SiSpringboot,
  kotlin: SiKotlin,
  dart: SiDart,
  bootstrap: SiBootstrap,
  jquery: SiJquery,
  wearos: SiWearos,
  yolo: SiYolo,
  aws: FaAws,
  firebase: SiFirebase,
  github: SiGithub,
  gradle: SiGradle,
  intellij: SiIntellijidea,
  androidstudio: SiAndroidstudio,
  eclipse: SiEclipseide,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>항해 장비</h2>
      <div className="rows">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3>{group.title}</h3>
            <ul className="gear">
              {group.items.map((skill) => {
                const Icon = icons[skill.icon]
                return (
                  <li key={skill.name}>
                    {Icon
                      ? <Icon color={skill.color} aria-hidden="true" />
                      : <span className="gear-badge" style={{ color: skill.color }} aria-hidden="true">{skill.badge}</span>}
                    <span>{skill.name}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
