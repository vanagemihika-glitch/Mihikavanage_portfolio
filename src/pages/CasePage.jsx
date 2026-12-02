import { useParams } from 'react-router-dom';
import CaseStudy from '../components/CaseStudy.jsx';
import { getCase, getNextCase, getPrevCase } from '../data/cases/index.js';
import Project from './Project.jsx';

/**
 * /work/:slug — projects with a dedicated case study (src/data/cases) get the
 * editorial template; any other project keeps the original Project page.
 */
export default function CasePage() {
  const { slug } = useParams();
  const data = getCase(slug);
  if (!data) return <Project />;
  return <CaseStudy key={slug} data={data} prev={getPrevCase(slug)} next={getNextCase(slug)} />;
}
