import Breadcrumb from '../components/Breadcrumb.jsx';
import Layout from '../components/Layout.jsx';
import RisingHeading from '../components/RisingHeading.jsx';
import WorkflowCards from '../components/WorkflowCards.jsx';
import { workflows } from '../data/workflows.js';

export default function Workflows() {
  return (
    <Layout>
      <header className="page-head">
        <Breadcrumb current="Workflows" />
        <RisingHeading as="h1">Automation workflows</RisingHeading>
        <p className="lead">My n8n workflows, grouped by the job they do. Open one to read how it works.</p>
      </header>
      <WorkflowCards items={workflows} />
      <p className="note">Client and company details are left out for confidentiality.</p>
      <p className="cta"><a className="btn line" href="/#automation">Back to home</a></p>
    </Layout>
  );
}
