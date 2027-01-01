import Flow from './Flow.jsx';
import Icon from './Icon.jsx';

export default function WorkflowCards({ items, as: Title = 'h2' }) {
  return (
    <div className="wfs">
      {items.map(({ slug, title, summary, flow }, i) => (
        <article className="wf" key={slug}>
          <Title><a href={`/workflows/${slug}.html`}>{title}</a></Title>
          <p>{summary}</p>
          <Flow steps={flow} order={i} />
          <span className="go" aria-hidden="true">View case study<Icon name="ne" /></span>
        </article>
      ))}
    </div>
  );
}
