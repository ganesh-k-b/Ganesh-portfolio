<<<<<<< HEAD
import { FaAngular, FaAws, FaCss3Alt, FaDatabase, FaGitAlt, FaGithub, FaHtml5, FaJs, FaPython, FaReact } from 'react-icons/fa'
=======
import { FaAws, FaCss3Alt, FaDatabase, FaGitAlt, FaGithub, FaHtml5, FaJs, FaPython, FaReact } from 'react-icons/fa'
>>>>>>> origin/main
import { FiCode, FiServer } from 'react-icons/fi'
import { SiDjango, SiFastapi, SiMysql, SiSqlalchemy, SiSqlite } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

/**
 * Maps a technology name to its icon. Only icons that exist for a technology
 * are used; anything else falls back to a neutral code icon instead of a
 * wrong logo.
 */
const ICONS = {
  HTML: FaHtml5,
  HTML5: FaHtml5,
  CSS: FaCss3Alt,
  CSS3: FaCss3Alt,
  JavaScript: FaJs,
<<<<<<< HEAD
  Angular: FaAngular,
=======
>>>>>>> origin/main
  'React.js': FaReact,
  Python: FaPython,
  Django: SiDjango,
  'Django REST Framework': FiServer,
  FastAPI: SiFastapi,
  SQLAlchemy: SiSqlalchemy,
  'REST APIs': FiServer,
  'RESTful APIs': FiServer,
  SQL: FaDatabase,
  MySQL: SiMysql,
  SQLite: SiSqlite,
<<<<<<< HEAD
  'Amazon EC2': FaAws,
  'Amazon S3': FaAws,
  'Amazon Athena': FaAws,
  'AWS Glue': FaAws,
=======
>>>>>>> origin/main
  'AWS EC2': FaAws,
  'AWS S3': FaAws,
  'AWS IAM': FaAws,
  'AWS Athena': FaAws,
  Git: FaGitAlt,
  GitHub: FaGithub,
  'VS Code': VscVscode,
}

function TechIcon({ name }) {
  const Icon = ICONS[name] ?? FiCode
  return <Icon aria-hidden="true" focusable="false" />
}

export default TechIcon
