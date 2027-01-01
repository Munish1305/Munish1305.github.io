import Breadcrumb from '../components/Breadcrumb.jsx';
import Flow from '../components/Flow.jsx';
import Icon from '../components/Icon.jsx';
import Layout from '../components/Layout.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import { workflows } from '../data/workflows.js';

export default function CaseStudy({ slug }) {
  const index = workflows.findIndex((w) => w.slug === slug);
  const { title, summary, area, tools, flow, problem, how, features, result } = workflows[index];
  const next = workflows[(index + 1) % workflows.length];
  const facts = [['Type', 'n8n automation'], ['Area', area], ['My role', 'Workflow developer, 7Span team'], ['Tools', tools.join(', ')]];
  return (
    <Layout>
      <header className="page-head">
        <Breadcrumb current={title} parent={{ href: '/workflows.html', label: 'Workflows' }} />
        <RisingHeading as="h1">{title}</RisingHeading>
        <p className="lead">{summary}</p>
      </header>
      <div className="case-flow"><Flow steps={flow} details /></div>
      <div className="case-body">
        <dl className="meta">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <article>
          <RisingHeading>The problem</RisingHeading>
          {problem.map((text) => <p key={text}>{text}</p>)}
          <RisingHeading>How it works</RisingHeading>
          {how.map(({ label, text }) => <p key={text}>{label && <><strong>{label}</strong> </>}{text}</p>)}
          <RisingHeading>What it does</RisingHeading>
          <ul>{features.map((text) => <li key={text}>{text}</li>)}</ul>
          <RisingHeading>Result</RisingHeading>
          <p>{result}</p>
          <p className="note">Client and company details are left out for confidentiality.</p>
        </article>
      </div>
      <nav className="next" aria-label="More case studies">
        <a className="btn line" href="/workflows.html">All workflows</a>
        <a className="next-link" href={`/workflows/${next.slug}.html`}>
          <small>Next case study</small>
          <span>{next.title}</span>
          <Icon name="ne" />
        </a>
      </nav>
    </Layout>
  );
}
